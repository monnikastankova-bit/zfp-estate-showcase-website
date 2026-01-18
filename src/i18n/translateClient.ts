import type { Lang } from "./LanguageContext";
import { supabase } from "@/integrations/supabase/client";

const LS_PREFIX = "zfp_i18n_v2:";

function cacheKey(lang: Lang, route: string, k: string) {
  return `${LS_PREFIX}${lang}:${route}:${k}`;
}

export async function translateRoute({
  targetLang,
  routeKey,
  entries,
}: {
  targetLang: Lang;
  routeKey: string;
  entries: Record<string, string>;
}): Promise<Record<string, string>> {
  // CZ is master - return as-is
  if (targetLang === "cz") return entries;

  const result: Record<string, string> = {};
  const missing: Array<{ key: string; text: string }> = [];

  // Check localStorage cache first
  for (const [k, v] of Object.entries(entries)) {
    const cached = localStorage.getItem(cacheKey(targetLang, routeKey, k));
    if (cached) {
      result[k] = cached;
    } else {
      missing.push({ key: k, text: v });
    }
  }

  // If all cached, return immediately
  if (missing.length === 0) {
    return result;
  }

  try {
    // Call the Supabase edge function with correct payload format
    const payload = {
      target_lang: targetLang,
      texts: missing.map((m) => ({
        entity_type: routeKey,
        entity_id: m.key,
        field_key: "text",
        text: m.text,
      })),
    };

    const { data, error } = await supabase.functions.invoke("translate", {
      body: payload,
    });

    if (error) {
      console.warn("Translation error:", error);
      // Return CZ fallback on error
      return { ...entries };
    }

    if (data?.ok && data.translations) {
      for (const t of data.translations) {
        const key = t.entity_id;
        const translated = t.translated_text;
        if (key && translated) {
          result[key] = translated;
          // Cache in localStorage
          localStorage.setItem(cacheKey(targetLang, routeKey, key), translated);
        }
      }
    } else if (data?.error === "DEEPL_NOT_CONFIGURED") {
      console.warn("DeepL API not configured, using CZ fallback");
      return { ...entries };
    }
  } catch (err) {
    console.warn("Translation fetch failed:", err);
    // On error, return CZ fallback
    return { ...entries };
  }

  // Merge: result contains translated values, entries has CZ fallback for any missing
  return { ...entries, ...result };
}
