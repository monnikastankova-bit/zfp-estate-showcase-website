import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface OriginEmailRequest {
  submissionId: string;
  fullName: string;
  email: string;
  phone: string;
  company?: string;
  role?: string;
  note?: string;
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
  zoningStudyRequired?: boolean;
  zoningDecision?: boolean;
  buildingPermit?: boolean;
  projectIntentDescription?: string;
  hasProjectDocumentation?: boolean;
  hasAuthoritiesStatements?: boolean;
  hasIssuedDecisions?: boolean;
  hasOngoingProceedings?: boolean;
  hasBudgets?: boolean;
  additionalInfo?: string;
  attachmentPaths?: string[];
}

const formatBoolean = (val: boolean | undefined | null): string => {
  if (val === true) return "Ano";
  if (val === false) return "Ne";
  return "Neuvedeno";
};

const handler = async (req: Request): Promise<Response> => {
  console.log("send-origin-email function called");

  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const data: OriginEmailRequest = await req.json();
    console.log("Received submission data for:", data.fullName, data.projectName);

    // Generate signed URLs for attachments if any
    let attachmentLinks = "";
    if (data.attachmentPaths && data.attachmentPaths.length > 0) {
      const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
      const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
      const supabase = createClient(supabaseUrl, supabaseServiceKey);

      const signedUrls: string[] = [];
      for (const path of data.attachmentPaths) {
        const { data: signedUrlData, error } = await supabase.storage
          .from("origin-submissions")
          .createSignedUrl(path, 60 * 60 * 24 * 7); // 7 days expiry

        if (!error && signedUrlData?.signedUrl) {
          const fileName = path.split("/").pop() || path;
          signedUrls.push(`<li><a href="${signedUrlData.signedUrl}">${fileName}</a></li>`);
        } else {
          console.error("Error creating signed URL for:", path, error);
          signedUrls.push(`<li>${path.split("/").pop() || path} (odkaz nelze vygenerovat)</li>`);
        }
      }
      attachmentLinks = `
        <h3 style="margin-top: 24px; color: #333;">Přílohy (${data.attachmentPaths.length})</h3>
        <ul>${signedUrls.join("")}</ul>
      `;
    }

    const emailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 700px; margin: 0 auto; }
          h2 { color: #2C2825; border-bottom: 2px solid #C4A86C; padding-bottom: 8px; }
          h3 { color: #555; margin-top: 20px; font-size: 16px; }
          .section { background: #f9f9f9; padding: 16px; margin: 12px 0; border-left: 3px solid #C4A86C; }
          .label { font-weight: bold; color: #666; }
          .value { color: #333; }
          ul { padding-left: 20px; }
          li { margin: 4px 0; }
          a { color: #C4A86C; }
        </style>
      </head>
      <body>
        <h2>Nový dotazník – ${data.projectName || "bez názvu projektu"}</h2>
        
        <div class="section">
          <h3>Odesílatel</h3>
          <p><span class="label">Jméno:</span> <span class="value">${data.fullName}</span></p>
          <p><span class="label">E-mail:</span> <span class="value">${data.email}</span></p>
          <p><span class="label">Telefon:</span> <span class="value">${data.phone}</span></p>
          ${data.company ? `<p><span class="label">Společnost:</span> <span class="value">${data.company}</span></p>` : ""}
          ${data.role ? `<p><span class="label">Role:</span> <span class="value">${data.role}</span></p>` : ""}
          ${data.note ? `<p><span class="label">Poznámka:</span> <span class="value">${data.note}</span></p>` : ""}
        </div>

        <div class="section">
          <h3>Základní údaje o projektu</h3>
          <p><span class="label">Název projektu:</span> <span class="value">${data.projectName || "Neuvedeno"}</span></p>
          <p><span class="label">Předmět koupě:</span> <span class="value">${data.purchaseSubject || "Neuvedeno"}</span></p>
          <p><span class="label">Kupní cena:</span> <span class="value">${data.purchasePrice || "Neuvedeno"}</span></p>
          <p><span class="label">Výměra:</span> <span class="value">${data.areaSize || "Neuvedeno"}</span></p>
        </div>

        <div class="section">
          <h3>Lokalita</h3>
          <p>${data.localityDescription || "Neuvedeno"}</p>
        </div>

        <div class="section">
          <h3>Vlastnictví / Katastr nemovitostí</h3>
          <p><span class="label">Vlastník:</span> <span class="value">${data.owner || "Neuvedeno"}</span></p>
          <p><span class="label">Obec:</span> <span class="value">${data.municipality || "Neuvedeno"}</span></p>
          <p><span class="label">Katastrální území:</span> <span class="value">${data.cadastralArea || "Neuvedeno"}</span></p>
          <p><span class="label">Číslo LV:</span> <span class="value">${data.landRegistryNumber || "Neuvedeno"}</span></p>
          <p><span class="label">Parcelní čísla:</span> <span class="value">${data.parcelNumbers || "Neuvedeno"}</span></p>
        </div>

        <div class="section">
          <h3>Územní plán</h3>
          <p><span class="label">Využití dle ÚP:</span> <span class="value">${data.zoningPlanUse || "Neuvedeno"}</span></p>
          <p><span class="label">Vyžadována územní studie:</span> <span class="value">${formatBoolean(data.zoningStudyRequired)}</span></p>
          <p><span class="label">Územní rozhodnutí:</span> <span class="value">${formatBoolean(data.zoningDecision)}</span></p>
          <p><span class="label">Stavební povolení:</span> <span class="value">${formatBoolean(data.buildingPermit)}</span></p>
        </div>

        <div class="section">
          <h3>Popis záměru</h3>
          <p>${data.projectIntentDescription || "Neuvedeno"}</p>
        </div>

        <div class="section">
          <h3>Dostupné doklady</h3>
          <p><span class="label">Projektová dokumentace:</span> <span class="value">${formatBoolean(data.hasProjectDocumentation)}</span></p>
          <p><span class="label">Vyjádření dotčených orgánů:</span> <span class="value">${formatBoolean(data.hasAuthoritiesStatements)}</span></p>
          <p><span class="label">Vydaná rozhodnutí:</span> <span class="value">${formatBoolean(data.hasIssuedDecisions)}</span></p>
          <p><span class="label">Probíhající řízení:</span> <span class="value">${formatBoolean(data.hasOngoingProceedings)}</span></p>
        </div>

        <div class="section">
          <h3>Rozpočty</h3>
          <p><span class="label">Má rozpočty:</span> <span class="value">${formatBoolean(data.hasBudgets)}</span></p>
        </div>

        ${data.additionalInfo ? `
        <div class="section">
          <h3>Doplňující informace</h3>
          <p>${data.additionalInfo}</p>
        </div>
        ` : ""}

        ${attachmentLinks}

        <p style="margin-top: 32px; color: #888; font-size: 12px;">
          Submission ID: ${data.submissionId}<br>
          Odesláno: ${new Date().toLocaleString("cs-CZ")}
        </p>
      </body>
      </html>
    `;

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "ZFP Estate <onboarding@resend.dev>",
        to: ["info@zfpestate.cz"],
        subject: `Nový dotazník – ${data.projectName || "bez názvu"}`,
        html: emailHtml,
      }),
    });

    const emailResult = await emailResponse.json();
    
    if (!emailResponse.ok) {
      console.error("Resend API error:", emailResult);
      throw new Error(emailResult.message || "Failed to send email");
    }

    console.log("Email sent successfully:", emailResult);

    return new Response(JSON.stringify({ success: true, emailId: emailResult.id }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    console.error("Error in send-origin-email function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
