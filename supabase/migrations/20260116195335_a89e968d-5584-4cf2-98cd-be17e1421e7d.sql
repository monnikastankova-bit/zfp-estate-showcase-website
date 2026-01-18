-- Create storage bucket for origin submissions (private)
INSERT INTO storage.buckets (id, name, public)
VALUES ('origin-submissions', 'origin-submissions', false)
ON CONFLICT (id) DO NOTHING;

-- Create origin_submissions table
CREATE TABLE public.origin_submissions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  
  -- Step 1: Contact info
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  company TEXT,
  role TEXT,
  note TEXT,
  
  -- Step 2: Project info - Basic
  project_name TEXT,
  purchase_subject TEXT,
  purchase_price TEXT,
  area_size TEXT,
  
  -- Locality
  locality_description TEXT,
  
  -- Ownership / KN-LV
  owner TEXT,
  municipality TEXT,
  cadastral_area TEXT,
  land_registry_number TEXT,
  parcel_numbers TEXT,
  
  -- Zoning
  zoning_plan_use TEXT,
  zoning_study_required BOOLEAN,
  zoning_decision BOOLEAN,
  building_permit BOOLEAN,
  
  -- Project intent
  project_intent_description TEXT,
  
  -- Documents
  has_project_documentation BOOLEAN,
  has_authorities_statements BOOLEAN,
  has_issued_decisions BOOLEAN,
  has_ongoing_proceedings BOOLEAN,
  
  -- Budgets
  has_budgets BOOLEAN,
  
  -- Additional
  additional_info TEXT,
  
  -- Attachments (array of storage paths)
  attachment_paths JSONB DEFAULT '[]'::jsonb,
  
  -- Marketing consent
  marketing_consent BOOLEAN DEFAULT false
);

-- Enable RLS
ALTER TABLE public.origin_submissions ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert (public form)
CREATE POLICY "Anyone can insert origin submissions"
ON public.origin_submissions
FOR INSERT
WITH CHECK (true);

-- Only authenticated users with admin role can read (for future admin panel)
CREATE POLICY "Only admins can read origin submissions"
ON public.origin_submissions
FOR SELECT
USING (false);

-- Storage policies for origin-submissions bucket
-- Allow anyone to upload files (public form)
CREATE POLICY "Anyone can upload to origin-submissions"
ON storage.objects
FOR INSERT
WITH CHECK (bucket_id = 'origin-submissions');

-- Allow reading files only via signed URLs (no public read)
CREATE POLICY "No public read for origin-submissions"
ON storage.objects
FOR SELECT
USING (bucket_id = 'origin-submissions' AND false);