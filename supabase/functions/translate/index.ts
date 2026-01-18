import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface TranslationRequest {
  texts: Array<{
    entity_type: string  // routeKey (e.g., "home-hero", "projekty")
    entity_id: string    // field key (e.g., "title", "subtitle")
    field_key: string    // always "text" for simple translations
    text: string         // CZ source text
  }>
  target_lang: string    // "en", "de", "pl"
}

interface DeepLTranslation {
  detected_source_language: string
  text: string
}

interface DeepLResponse {
  translations: DeepLTranslation[]
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const { texts, target_lang }: TranslationRequest = await req.json()

    if (!texts || !Array.isArray(texts) || texts.length === 0) {
      return new Response(
        JSON.stringify({ ok: false, error: 'texts array is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (!target_lang || !['en', 'de', 'pl'].includes(target_lang)) {
      return new Response(
        JSON.stringify({ ok: false, error: 'target_lang must be one of: en, de, pl' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseServiceKey)

    // Sanitize DeepL API key
    const rawKey = Deno.env.get('DEEPL_API_KEY') ?? ''
    const authKey = rawKey.trim()
    
    if (!authKey) {
      console.warn('DEEPL_API_KEY not configured')
      return new Response(
        JSON.stringify({ ok: false, error: 'DEEPL_NOT_CONFIGURED' }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const keyLastFour = authKey.slice(-4)
    console.log(`DeepL key ends with: ...${keyLastFour}`)

    // Check cached translations in database
    const existingTranslations: Record<string, string> = {}
    const textsToTranslate: typeof texts = []

    for (const item of texts) {
      // Create a composite key for cache lookup
      const cacheKey = `${item.entity_type}::${item.entity_id}`
      
      const { data: existing } = await supabase
        .from('translations')
        .select('text')
        .eq('entity_type', item.entity_type)
        .eq('entity_id', item.entity_id)
        .eq('field_key', item.field_key)
        .eq('lang', target_lang)
        .single()

      if (existing) {
        existingTranslations[cacheKey] = existing.text
      } else {
        textsToTranslate.push(item)
      }
    }

    // Return cached if all exist
    if (textsToTranslate.length === 0) {
      console.log('All translations from cache')
      const result = texts.map(item => {
        const cacheKey = `${item.entity_type}::${item.entity_id}`
        return {
          entity_type: item.entity_type,
          entity_id: item.entity_id,
          field_key: item.field_key,
          translated_text: existingTranslations[cacheKey],
          lang: target_lang
        }
      })

      return new Response(
        JSON.stringify({ ok: true, translations: result, from_cache: true }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    console.log(`Translating ${textsToTranslate.length} texts via DeepL`)

    // DeepL API call
    const deeplLangMap: Record<string, string> = { 'en': 'EN', 'de': 'DE', 'pl': 'PL' }
    const isFreeKey = authKey.endsWith(':fx')
    const deeplEndpoint = isFreeKey 
      ? 'https://api-free.deepl.com/v2/translate'
      : 'https://api.deepl.com/v2/translate'

    console.log(`Using endpoint: ${deeplEndpoint} (free: ${isFreeKey})`)

    // Form-encoded body for DeepL API
    const formParams = new URLSearchParams()
    formParams.append('source_lang', 'CS')
    formParams.append('target_lang', deeplLangMap[target_lang])
    for (const item of textsToTranslate) {
      formParams.append('text', item.text)
    }

    // Use Authorization header instead of auth_key parameter
    const headers = new Headers()
    headers.set('Content-Type', 'application/x-www-form-urlencoded')
    headers.set('Authorization', `DeepL-Auth-Key ${authKey}`)

    const deeplResponse = await fetch(deeplEndpoint, {
      method: 'POST',
      headers: headers,
      body: formParams.toString(),
    })

    console.log(`DeepL status: ${deeplResponse.status}`)

    if (!deeplResponse.ok) {
      const errorText = await deeplResponse.text()
      console.error('DeepL error:', deeplResponse.status, errorText.substring(0, 100))
      return new Response(
        JSON.stringify({ ok: false, error: 'DEEPL_CALL_FAILED', status: deeplResponse.status }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const deeplData: DeepLResponse = await deeplResponse.json()
    console.log(`DeepL returned ${deeplData.translations?.length || 0} translations`)
    if (deeplData.translations?.[0]) {
      console.log(`First translation (60 chars): ${deeplData.translations[0].text.substring(0, 60)}`)
    }

    // Store new translations
    const newTranslations: Array<{
      entity_type: string
      entity_id: string
      field_key: string
      lang: string
      text: string
    }> = []

    for (let i = 0; i < textsToTranslate.length; i++) {
      const item = textsToTranslate[i]
      const translatedText = deeplData.translations[i]?.text || item.text
      const cacheKey = `${item.entity_type}::${item.entity_id}`

      newTranslations.push({
        entity_type: item.entity_type,
        entity_id: item.entity_id,
        field_key: item.field_key,
        lang: target_lang,
        text: translatedText,
      })

      existingTranslations[cacheKey] = translatedText
    }

    const { error: insertError } = await supabase
      .from('translations')
      .upsert(newTranslations, { onConflict: 'entity_type,entity_id,field_key,lang' })

    if (insertError) {
      console.error('DB insert error:', insertError)
    } else {
      console.log(`Cached ${newTranslations.length} translations`)
    }

    // Build result
    const result = texts.map(item => {
      const cacheKey = `${item.entity_type}::${item.entity_id}`
      return {
        entity_type: item.entity_type,
        entity_id: item.entity_id,
        field_key: item.field_key,
        translated_text: existingTranslations[cacheKey],
        lang: target_lang
      }
    })

    return new Response(
      JSON.stringify({ ok: true, translations: result, from_cache: false }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Translation error:', error)
    return new Response(
      JSON.stringify({ ok: false, error: 'INTERNAL_ERROR', details: String(error) }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})
