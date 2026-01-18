-- Create translations table for storing multilingual content
CREATE TABLE public.translations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  entity_type TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  field_key TEXT NOT NULL,
  lang TEXT NOT NULL,
  text TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(entity_type, entity_id, field_key, lang)
);

-- Create index for fast lookups
CREATE INDEX idx_translations_lookup ON public.translations(entity_type, entity_id, lang);
CREATE INDEX idx_translations_lang ON public.translations(lang);

-- Enable Row Level Security
ALTER TABLE public.translations ENABLE ROW LEVEL SECURITY;

-- Allow public READ-ONLY access (website visitors can read translations)
CREATE POLICY "Public read access"
ON public.translations
FOR SELECT
USING (true);

-- Allow INSERT only for service_role (server-side edge functions)
CREATE POLICY "Server insert access"
ON public.translations
FOR INSERT
WITH CHECK (auth.role() = 'service_role');

-- Allow UPDATE only for service_role
CREATE POLICY "Server update access"
ON public.translations
FOR UPDATE
USING (auth.role() = 'service_role')
WITH CHECK (auth.role() = 'service_role');

-- Allow DELETE only for service_role
CREATE POLICY "Server delete access"
ON public.translations
FOR DELETE
USING (auth.role() = 'service_role');

-- Create trigger for automatic timestamp updates
CREATE OR REPLACE FUNCTION public.update_translations_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_translations_updated_at
BEFORE UPDATE ON public.translations
FOR EACH ROW
EXECUTE FUNCTION public.update_translations_updated_at();