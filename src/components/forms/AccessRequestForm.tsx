import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { accessRequestSchema, type AccessRequestFormData } from "@/lib/validations";
import { supabase } from "@/integrations/supabase/client";
import { useLang } from "@/i18n/LanguageContext";
import { useT } from "@/i18n/useT";
import { FormPrivacyNotice } from "./FormPrivacyNotice";
import { EmailField } from "./EmailField";

const cz = {
  name: "Jméno",
  email: "Email",
  phone: "Telefon",
  company: "Společnost / Role",
  message: "Zpráva",
  gdprConsent: "Souhlasím se zpracováním osobních údajů dle",
  gdpr: "GDPR",
  submit: "Odeslat žádost",
  submitting: "Odesílám...",
  successTitle: "Děkujeme!",
  successMessage: "Budeme vás kontaktovat co nejdříve.",
  toastSuccess: "Děkujeme za vaši žádost! Budeme vás kontaktovat.",
};

interface AccessRequestFormProps {
  section: "EstateOrigin" | "EstateElite";
}

export const AccessRequestForm = ({ section }: AccessRequestFormProps) => {
  const { lang } = useLang();
  const t = useT("access-request-form", cz);
  const [formSuccess, setFormSuccess] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);
  
  const methods = useForm<AccessRequestFormData>({
    resolver: zodResolver(accessRequestSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {
      section,
      jazyk: lang,
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = methods;

  const sectionLabel = section === "EstateElite" ? "Estate Elite" : "Estate Origin";

  const onSubmit = async (data: AccessRequestFormData) => {
    // Honeypot check
    if (data.website) {
      console.log("Spam detected");
      return;
    }

    // TEMPORARY: Disabled backend submission for pre-launch
    // Simulate a short delay for UX
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Show local success message only - no network requests
    toast.success(t("toastSuccess"), {
      duration: 5000,
    });
    setFormSuccess(true);
    reset();
    
    setTimeout(() => setFormSuccess(false), 10000);
    
    // TODO: Re-enable backend submission after secure server integration
    // Original code: supabase.functions.invoke("send-contact-email", { ... });
  };

  if (formSuccess) {
    return (
      <div className="py-12 text-center">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-accent/20 flex items-center justify-center">
          <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h4 className="text-foreground font-display text-xl mb-2">{t("successTitle")}</h4>
        <p className="text-muted-foreground font-body">{t("successMessage")}</p>
      </div>
    );
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Honeypot */}
        <input
          type="text"
          {...register("website")}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        <div>
          <label className="block text-sm text-foreground/70 mb-2 font-body">
            {t("name")} <span className="text-accent">*</span>
          </label>
          <input
            type="text"
            {...register("jmeno")}
            className={`w-full px-4 py-3 bg-white border text-foreground font-body focus:outline-none transition-colors placeholder:text-muted-foreground ${
              errors.jmeno ? "border-destructive" : "border-border/50 focus:border-accent/50"
            }`}
          />
          {errors.jmeno && (
            <p className="mt-1 text-xs text-destructive">{errors.jmeno.message}</p>
          )}
        </div>

        <EmailField
          name="email"
          label={t("email")}
          placeholder="jan@email.cz"
          labelClassName="text-foreground/70"
          inputClassName="bg-white border-border/50 focus:border-accent/50 text-foreground"
        />

      <div>
        <label className="block text-sm text-foreground/70 mb-2 font-body">
          {t("phone")}
        </label>
        <input
          type="tel"
          {...register("telefon")}
          placeholder="+420 xxx xxx xxx"
          className={`w-full px-4 py-3 bg-white border text-foreground font-body focus:outline-none transition-colors placeholder:text-muted-foreground ${
            errors.telefon ? "border-destructive" : "border-border/50 focus:border-accent/50"
          }`}
        />
        {errors.telefon && (
          <p className="mt-1 text-xs text-destructive">{errors.telefon.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm text-foreground/70 mb-2 font-body">
          {t("company")}
        </label>
        <input
          type="text"
          {...register("spolecnost")}
          className="w-full px-4 py-3 bg-white border border-border/50 text-foreground font-body focus:outline-none focus:border-accent/50 transition-colors placeholder:text-muted-foreground"
        />
      </div>

      <div>
        <label className="block text-sm text-foreground/70 mb-2 font-body">
          {t("message")} <span className="text-accent">*</span>
        </label>
        <textarea
          {...register("zprava")}
          rows={3}
          className={`w-full px-4 py-3 bg-white border text-foreground font-body focus:outline-none transition-colors resize-none placeholder:text-muted-foreground ${
            errors.zprava ? "border-destructive" : "border-border/50 focus:border-accent/50"
          }`}
        />
        {errors.zprava && (
          <p className="mt-1 text-xs text-destructive">{errors.zprava.message}</p>
        )}
      </div>

      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          {...register("gdprSouhlas")}
          id={`gdpr-${section.toLowerCase()}`}
          className="mt-1 accent-accent"
        />
        <label htmlFor={`gdpr-${section.toLowerCase()}`} className="text-sm text-foreground/70 font-body">
          {t("gdprConsent")}{" "}
          <Link to={`/${lang}/gdpr`} className="text-accent hover:underline">
            {t("gdpr")}
          </Link>{" "}
          <span className="text-accent">*</span>
        </label>
      </div>
      {errors.gdprSouhlas && (
        <p className="text-xs text-destructive">{errors.gdprSouhlas.message}</p>
      )}

      <FormPrivacyNotice 
        showMarketingCheckbox={true}
        marketingChecked={marketingConsent}
        onMarketingChange={setMarketingConsent}
      />

        <Button
          type="submit"
          variant="gold"
          size="lg"
          className="w-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? t("submitting") : t("submit")}
        </Button>
      </form>
    </FormProvider>
  );
};
