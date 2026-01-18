import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { contactFormSchema, type ContactFormData } from "@/lib/validations";
import { supabase } from "@/integrations/supabase/client";
import { useLang } from "@/i18n/LanguageContext";
import { useT } from "@/i18n/useT";
import { EmailField } from "./EmailField";

const topics = [
  { value: "obecne", label: "Obecné" },
  { value: "projekty", label: "Projekty" },
  { value: "estate-origin", label: "Estate Origin" },
  { value: "estate-elite", label: "Estate Elite" },
  { value: "jine", label: "Jiné" },
];

const cz = {
  name: "Jméno",
  email: "Email",
  phone: "Telefon",
  topic: "Téma",
  selectTopic: "Vyberte téma",
  message: "Zpráva",
  gdpr: "Souhlasím se zpracováním osobních údajů dle",
  submit: "Odeslat",
  submitting: "Odesílám...",
  success: "Děkujeme za vaši zprávu! Odpovíme vám co nejdříve.",
  error: "Odeslání se nezdařilo. Zkuste to prosím znovu.",
};

export const ContactForm = () => {
  const { lang } = useLang();
  const t = useT("contactForm", cz);
  const [formSuccess, setFormSuccess] = useState(false);
  

  const methods = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = methods;

  const onSubmit = async (data: ContactFormData) => {
    // Honeypot check
    if (data.website) {
      console.log("Spam detected");
      return;
    }

    // TEMPORARY: Disabled backend submission for pre-launch
    // Simulate a short delay for UX
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Show local success message only - no network requests
    toast.success(t("success"), { duration: 5000 });
    setFormSuccess(true);
    reset();
    
    // Reset success state after 10 seconds
    setTimeout(() => setFormSuccess(false), 10000);
    
    // TODO: Re-enable backend submission after secure server integration
    // Original code:
    // const { data: responseData, error } = await supabase.functions.invoke("send-contact-email", { ... });
  };

  if (formSuccess) {
    return (
      <div className="py-12 text-center">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-accent/20 flex items-center justify-center">
          <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h4 className="text-cream font-display text-xl mb-2">Děkujeme!</h4>
        <p className="text-cream-muted font-body">{t("success")}</p>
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm text-cream-muted mb-2 font-body">
              {t("name")} <span className="text-accent">*</span>
            </label>
            <input
              type="text"
              {...register("jmeno")}
              className={`w-full px-4 py-3 bg-secondary/30 border text-foreground font-body focus:outline-none transition-colors placeholder:text-muted-foreground ${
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
            labelClassName="text-cream-muted"
            inputClassName="bg-secondary/30 border-border/50 focus:border-accent/50 text-foreground"
          />
        </div>

      <div>
        <label className="block text-sm text-cream-muted mb-2 font-body">
          {t("phone")}
        </label>
        <input
          type="tel"
          {...register("telefon")}
          placeholder="+420 xxx xxx xxx"
          className={`w-full px-4 py-3 bg-secondary/30 border text-foreground font-body focus:outline-none transition-colors placeholder:text-muted-foreground ${
            errors.telefon ? "border-destructive" : "border-border/50 focus:border-accent/50"
          }`}
        />
        {errors.telefon && (
          <p className="mt-1 text-xs text-destructive">{errors.telefon.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm text-cream-muted mb-2 font-body">
          {t("topic")} <span className="text-accent">*</span>
        </label>
        <select
          {...register("tema")}
          className={`w-full px-4 py-3 bg-secondary/30 border text-foreground font-body focus:outline-none transition-colors ${
            errors.tema ? "border-destructive" : "border-border/50 focus:border-accent/50"
          }`}
        >
          <option value="" className="bg-card text-foreground">{t("selectTopic")}</option>
          {topics.map((topic) => (
            <option key={topic.value} value={topic.value} className="bg-card text-foreground">
              {topic.label}
            </option>
          ))}
        </select>
        {errors.tema && (
          <p className="mt-1 text-xs text-destructive">{errors.tema.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm text-cream-muted mb-2 font-body">
          {t("message")} <span className="text-accent">*</span>
        </label>
        <textarea
          {...register("zprava")}
          rows={4}
          className={`w-full px-4 py-3 bg-secondary/30 border text-foreground font-body focus:outline-none transition-colors resize-none placeholder:text-muted-foreground ${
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
          id="gdpr-contact"
          className="mt-1 accent-accent"
        />
        <label htmlFor="gdpr-contact" className="text-sm text-muted-foreground font-body">
          {t("gdpr")}{" "}
          <Link to={`/${lang}/gdpr`} className="text-accent hover:underline">
            GDPR
          </Link>{" "}
          <span className="text-accent">*</span>
        </label>
      </div>
      {errors.gdprSouhlas && (
        <p className="text-xs text-destructive">{errors.gdprSouhlas.message}</p>
      )}
      
      <p className="mt-1 text-xs italic text-zinc-500 font-body">
        Odesláním formuláře berete na vědomí zpracování osobních údajů v souladu se Zásadami ochrany osobních údajů.
      </p>

        <Button
          type="submit"
          size="lg"
          className="w-full bg-champagne text-charcoal hover:bg-champagne/90 transition-all duration-200"
          disabled={isSubmitting}
        >
          {isSubmitting ? t("submitting") : t("submit")}
        </Button>
      </form>
    </FormProvider>
  );
};
