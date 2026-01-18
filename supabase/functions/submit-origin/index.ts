import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Simple in-memory rate limiting (resets on cold start)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = 5; // max requests
const RATE_WINDOW = 60 * 1000; // per minute

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);
  
  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_WINDOW });
    return false;
  }
  
  if (record.count >= RATE_LIMIT) {
    return true;
  }
  
  record.count++;
  return false;
}

// Validation functions
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email) && email.length <= 254;
}

function isValidPhone(phone: string): boolean {
  // Allow various phone formats
  const cleaned = phone.replace(/[\s\-\(\)\.]/g, "");
  return /^\+?[0-9]{9,15}$/.test(cleaned);
}

function sanitizeString(str: string | null | undefined, maxLength: number = 1000): string | null {
  if (!str) return null;
  // Remove potentially dangerous characters and limit length
  return str.slice(0, maxLength).replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "");
}

interface OriginSubmissionRequest {
  // Honeypot
  website?: string;
  
  // Step 1 - Contact
  fullName: string;
  email: string;
  phone: string;
  company?: string;
  role?: string;
  note?: string;
  
  // Step 2 - Project
  projectName?: string;
  purchaseSubject?: string;
  purchasePrice?: string;
  areaSize?: string;
  localityDescription?: string;
  owner?: string;
  municipality?: string;
  cadastralArea?: string;
  landRegistryNumber?: string;
  parcelNumbers?: string;
  zoningPlanUse?: string;
  zoningStudyRequired?: boolean | null;
  zoningDecision?: boolean | null;
  buildingPermit?: boolean | null;
  projectIntentDescription?: string;
  hasProjectDocumentation?: boolean | null;
  hasAuthoritiesStatements?: boolean | null;
  hasIssuedDecisions?: boolean | null;
  hasOngoingProceedings?: boolean | null;
  hasBudgets?: boolean | null;
  additionalInfo?: string;
  attachmentPaths?: string[];
  marketingConsent?: boolean;
}

const handler = async (req: Request): Promise<Response> => {
  console.log("submit-origin function called");

  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Rate limiting by IP
    const clientIP = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || 
                     req.headers.get("cf-connecting-ip") || 
                     "unknown";
    
    if (isRateLimited(clientIP)) {
      console.log("Rate limited:", clientIP);
      return new Response(
        JSON.stringify({ error: "Příliš mnoho požadavků. Zkuste to za chvíli." }),
        { status: 429, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const data: OriginSubmissionRequest = await req.json();
    
    // Honeypot check - if filled, it's a bot
    if (data.website && data.website.length > 0) {
      console.log("Honeypot triggered - bot detected");
      // Return success to not reveal detection
      return new Response(
        JSON.stringify({ success: true, submissionId: "fake-id" }),
        { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Validate required fields
    if (!data.fullName || data.fullName.trim().length < 2) {
      return new Response(
        JSON.stringify({ error: "Jméno je povinné" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    if (!data.email || !isValidEmail(data.email)) {
      return new Response(
        JSON.stringify({ error: "Neplatný e-mail" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    if (!data.phone || !isValidPhone(data.phone)) {
      return new Response(
        JSON.stringify({ error: "Neplatný telefon" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Create Supabase client with SERVICE_ROLE key (can bypass RLS)
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Generate submission ID
    const submissionId = crypto.randomUUID();

    // Sanitize all string inputs
    const sanitizedData = {
      id: submissionId,
      full_name: sanitizeString(data.fullName, 200)!,
      email: data.email.toLowerCase().trim(),
      phone: data.phone.trim(),
      company: sanitizeString(data.company, 200),
      role: sanitizeString(data.role, 100),
      note: sanitizeString(data.note, 2000),
      project_name: sanitizeString(data.projectName, 200),
      purchase_subject: sanitizeString(data.purchaseSubject, 500),
      purchase_price: sanitizeString(data.purchasePrice, 100),
      area_size: sanitizeString(data.areaSize, 100),
      locality_description: sanitizeString(data.localityDescription, 2000),
      owner: sanitizeString(data.owner, 200),
      municipality: sanitizeString(data.municipality, 200),
      cadastral_area: sanitizeString(data.cadastralArea, 200),
      land_registry_number: sanitizeString(data.landRegistryNumber, 100),
      parcel_numbers: sanitizeString(data.parcelNumbers, 500),
      zoning_plan_use: sanitizeString(data.zoningPlanUse, 500),
      zoning_study_required: data.zoningStudyRequired ?? null,
      zoning_decision: data.zoningDecision ?? null,
      building_permit: data.buildingPermit ?? null,
      project_intent_description: sanitizeString(data.projectIntentDescription, 5000),
      has_project_documentation: data.hasProjectDocumentation ?? null,
      has_authorities_statements: data.hasAuthoritiesStatements ?? null,
      has_issued_decisions: data.hasIssuedDecisions ?? null,
      has_ongoing_proceedings: data.hasOngoingProceedings ?? null,
      has_budgets: data.hasBudgets ?? null,
      additional_info: sanitizeString(data.additionalInfo, 5000),
      attachment_paths: data.attachmentPaths || [],
      marketing_consent: data.marketingConsent || false,
    };

    // Insert into database using service role
    const { error: dbError } = await supabase
      .from("origin_submissions")
      .insert(sanitizedData);

    if (dbError) {
      console.error("Database error:", dbError);
      return new Response(
        JSON.stringify({ error: "Chyba při ukládání dat" }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    console.log("Submission saved successfully:", submissionId);

    return new Response(
      JSON.stringify({ success: true, submissionId }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );

  } catch (error: any) {
    console.error("Error in submit-origin function:", error);
    return new Response(
      JSON.stringify({ error: "Nastala chyba při zpracování požadavku" }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
};

serve(handler);
