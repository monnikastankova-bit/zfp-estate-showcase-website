import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useLang } from "@/i18n/LanguageContext";
import { z } from "zod";
import { EmailFieldDark } from "./EmailField";

const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;

const projectInterestSchema = z.object({
  jmeno: z.string().min(2, "Jméno musí mít alespoň 2 znaky"),
  email: z.string()
    .min(1, "Vyplňte prosím e-mail.")
    .email("Zadejte prosím kompletní e-mail ve formátu např. jana@firma.cz."),
  telefon: z.string().optional().refine(
    (val) => !val || phoneRegex.test(val),
    "Zadejte platné telefonní číslo"
  ),
  zprava: z.string().min(5, "Zpráva musí mít alespoň 5 znaků"),
  gdprSouhlas: z.boolean().refine((val) => val === true, {
    message: "Musíte souhlasit se zpracováním osobních údajů",
  }),
  projectId: z.string().optional(),
  projectSlug: z.string().optional(),
  projectName: z.string().optional(),
  website: z.string().max(0, "").optional(),
});

type ProjectInterestFormData = z.infer<typeof projectInterestSchema>;

interface ProjectInterestFormProps {
  projectId: string;
  projectSlug: string;
  projectName: string;
}

export const ProjectInterestForm = ({ projectId, projectSlug, projectName }: ProjectInterestFormProps) => {
  const { lang } = useLang();
  const [marketingConsent, setMarketingConsent] = useState(false);
  
  const methods = useForm<ProjectInterestFormData>({
    resolver: zodResolver(projectInterestSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {
      projectId,
      projectSlug,
      projectName,
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = methods;

  const onSubmit = async (data: ProjectInterestFormData) => {
    // Honeypot check
    if (data.website) {
      console.log("Spam detected");
      return;
    }

    // TEMPORARY: Disabled backend submission for pre-launch
    // Simulate a short delay for UX
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Show local success message only - no network requests
    toast.success("Děkujeme za váš zájem! Budeme vás kontaktovat.", {
      duration: 5000,
    });
    reset();
    
    // TODO: Re-enable backend submission after secure server integration
    // Original code: supabase.functions.invoke("send-contact-email", { ... });
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Honeypot */}
        <input
          type="text"
          {...register("website")}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-white/90 mb-2 font-body">
              Jméno a příjmení <span className="text-white">*</span>
            </label>
            <input
              type="text"
              {...register("jmeno")}
              placeholder="Jan Novák"
              className={`w-full px-4 py-3 bg-white border text-charcoal font-body placeholder:text-warm-gray/60 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all ${
                errors.jmeno ? "border-red-400" : "border-transparent"
              }`}
            />
            {errors.jmeno && (
              <p className="mt-1 text-xs text-red-300">{errors.jmeno.message}</p>
            )}
          </div>
          <EmailFieldDark
            name="email"
            label="Email"
            placeholder="jan@email.cz"
          />
        </div>
      
      <div>
        <label className="block text-sm text-white/90 mb-2 font-body">
          Telefon <span className="text-white/60">(nepovinné)</span>
        </label>
        <input
          type="tel"
          {...register("telefon")}
          placeholder="+420 xxx xxx xxx"
          className={`w-full px-4 py-3 bg-white border text-charcoal font-body placeholder:text-warm-gray/60 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all ${
            errors.telefon ? "border-red-400" : "border-transparent"
          }`}
        />
        {errors.telefon && (
          <p className="mt-1 text-xs text-red-300">{errors.telefon.message}</p>
        )}
      </div>
      
      <div>
        <label className="block text-sm text-white/90 mb-2 font-body">
          Zpráva <span className="text-white">*</span>
        </label>
        <textarea
          {...register("zprava")}
          rows={4}
          placeholder="Vaše zpráva..."
          className={`w-full px-4 py-3 bg-white border text-charcoal font-body placeholder:text-warm-gray/60 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all resize-none ${
            errors.zprava ? "border-red-400" : "border-transparent"
          }`}
        />
        {errors.zprava && (
          <p className="mt-1 text-xs text-red-300">{errors.zprava.message}</p>
        )}
      </div>
      
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          {...register("gdprSouhlas")}
          id="gdpr-project"
          className="mt-1 w-4 h-4 accent-white"
        />
        <label htmlFor="gdpr-project" className="text-sm text-white/80 font-body">
          Souhlasím se zpracováním osobních údajů dle{" "}
          <Link to={`/${lang}/gdpr`} className="text-white hover:underline">
            GDPR
          </Link>{" "}
          <span className="text-white">*</span>
        </label>
      </div>
      {errors.gdprSouhlas && (
        <p className="text-xs text-red-300">{errors.gdprSouhlas.message}</p>
      )}
      
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id="marketing-project"
          checked={marketingConsent}
          onChange={(e) => setMarketingConsent(e.target.checked)}
          className="mt-0.5 w-4 h-4 accent-white"
        />
        <label htmlFor="marketing-project" className="text-sm text-white/70 font-body cursor-pointer">
          Souhlasím se zasíláním marketingových sdělení.
        </label>
      </div>
      
        <Button
          type="submit"
          variant="default"
          size="lg"
          className="w-full bg-white text-stone hover:bg-white/90"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Odesílám..." : "Odeslat"}
        </Button>
      </form>
    </FormProvider>
  );
};
