import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { eliteVipRequestSchema, type EliteVipRequestData } from "@/lib/eliteFormValidation";
import { useLang } from "@/i18n/LanguageContext";
import { FormPrivacyNotice } from "./FormPrivacyNotice";

const cz = {
  name: "Celé jméno",
  namePlaceholder: "Jan Novák",
  email: "Email",
  emailPlaceholder: "jan.novak@email.cz",
  phone: "Telefon",
  phonePlaceholder: "+420 123 456 789",
  clientType: "Typ klienta",
  clientTypePlaceholder: "Vyberte typ",
  investmentRange: "Investiční rozsah",
  investmentRangePlaceholder: "Vyberte rozsah",
  preferredLocation: "Preferovaná lokalita",
  preferredLocationPlaceholder: "Praha, Brno, Moravskoslezský kraj...",
  message: "Zpráva (volitelné)",
  messagePlaceholder: "Vaše zpráva nebo dotazy...",
  gdpr: "Souhlasím se zpracováním osobních údajů",
  submit: "Odeslat žádost o VIP přístup",
  submitting: "Odesílání...",
  successTitle: "Žádost odeslána",
  successMessage: "Děkujeme za Váš zájem. Budeme Vás kontaktovat.",
  errorTitle: "Chyba",
  errorMessage: "Nepodařilo se odeslat žádost. Zkuste to prosím znovu.",
  // Select options
  investor: "Investor",
  developer: "Developer",
  endClient: "Koncový klient",
  realtor: "Realitní makléř",
  other: "Jiné",
  range1: "do 5 mil. Kč",
  range2: "5–15 mil. Kč",
  range3: "15–50 mil. Kč",
  range4: "50–100 mil. Kč",
  range5: "nad 100 mil. Kč",
};

const en = {
  name: "Full name",
  namePlaceholder: "John Doe",
  email: "Email",
  emailPlaceholder: "john.doe@email.com",
  phone: "Phone",
  phonePlaceholder: "+420 123 456 789",
  clientType: "Client type",
  clientTypePlaceholder: "Select type",
  investmentRange: "Investment range",
  investmentRangePlaceholder: "Select range",
  preferredLocation: "Preferred location",
  preferredLocationPlaceholder: "Prague, Brno, Moravia-Silesia...",
  message: "Message (optional)",
  messagePlaceholder: "Your message or questions...",
  gdpr: "I agree to the processing of personal data",
  submit: "Submit VIP access request",
  submitting: "Submitting...",
  successTitle: "Request sent",
  successMessage: "Thank you for your interest. We will contact you shortly.",
  errorTitle: "Error",
  errorMessage: "Failed to send request. Please try again.",
  // Select options
  investor: "Investor",
  developer: "Developer",
  endClient: "End client",
  realtor: "Real estate agent",
  other: "Other",
  range1: "up to 5M CZK",
  range2: "5–15M CZK",
  range3: "15–50M CZK",
  range4: "50–100M CZK",
  range5: "over 100M CZK",
};

export const EliteVipRequestForm = () => {
  const { lang } = useLang();
  const t = lang === "en" ? en : cz;
  const { toast } = useToast();
  const [formSuccess, setFormSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);

  const form = useForm<EliteVipRequestData>({
    resolver: zodResolver(eliteVipRequestSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {
      jmeno: "",
      email: "",
      telefon: "",
      typKlienta: "",
      investicniRozsah: "",
      preferovanaLokace: "",
      zprava: "",
      gdprSouhlas: false,
      website: "",
    },
  });

  const onSubmit = async (data: EliteVipRequestData) => {
    // Honeypot check
    if (data.website) {
      setFormSuccess(true);
      return;
    }

    setIsSubmitting(true);

    // TEMPORARY: Disabled backend submission for pre-launch
    // Simulate a short delay for UX
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Show local success message only - no network requests
    setFormSuccess(true);
    toast({
      title: t.successTitle,
      description: t.successMessage,
    });
    form.reset();
    setIsSubmitting(false);
    
    // TODO: Re-enable backend submission after secure server integration
    // Original code: supabase.functions.invoke("send-contact-email", { ... });
  };

  if (formSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-12 text-center"
      >
        <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-4">
          <Check className="w-8 h-8 text-accent" />
        </div>
        <h3 className="text-xl font-display text-foreground mb-2">{t.successTitle}</h3>
        <p className="text-muted-foreground">{t.successMessage}</p>
      </motion.div>
    );
  }

  const inputStyles = "bg-white text-foreground placeholder:text-muted-foreground/60 border-border/50 focus:border-accent/50";

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        {/* Honeypot */}
        <input
          type="text"
          {...form.register("website")}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField
            control={form.control}
            name="jmeno"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground/80">{t.name} *</FormLabel>
                <FormControl>
                  <Input
                    placeholder={t.namePlaceholder}
                    {...field}
                    className={inputStyles}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground/80">{t.email} *</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder={t.emailPlaceholder}
                    {...field}
                    onBlur={() => {
                      field.onBlur();
                      form.trigger("email");
                    }}
                    className={inputStyles}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="telefon"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-foreground/80">{t.phone} *</FormLabel>
              <FormControl>
                <Input
                  type="tel"
                  placeholder={t.phonePlaceholder}
                  {...field}
                  className={inputStyles}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField
            control={form.control}
            name="typKlienta"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground/80">{t.clientType} *</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className={inputStyles}>
                      <SelectValue placeholder={t.clientTypePlaceholder} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="bg-white border-border">
                    <SelectItem value="investor">{t.investor}</SelectItem>
                    <SelectItem value="developer">{t.developer}</SelectItem>
                    <SelectItem value="end-client">{t.endClient}</SelectItem>
                    <SelectItem value="realtor">{t.realtor}</SelectItem>
                    <SelectItem value="other">{t.other}</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="investicniRozsah"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground/80">{t.investmentRange} *</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className={inputStyles}>
                      <SelectValue placeholder={t.investmentRangePlaceholder} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="bg-white border-border">
                    <SelectItem value="range-1">{t.range1}</SelectItem>
                    <SelectItem value="range-2">{t.range2}</SelectItem>
                    <SelectItem value="range-3">{t.range3}</SelectItem>
                    <SelectItem value="range-4">{t.range4}</SelectItem>
                    <SelectItem value="range-5">{t.range5}</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="preferovanaLokace"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-foreground/80">{t.preferredLocation}</FormLabel>
              <FormControl>
                <Input
                  placeholder={t.preferredLocationPlaceholder}
                  {...field}
                  className={inputStyles}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="zprava"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-foreground/80">{t.message}</FormLabel>
              <FormControl>
                <Textarea
                  placeholder={t.messagePlaceholder}
                  rows={3}
                  {...field}
                  className={inputStyles}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="gdprSouhlas"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0 pt-2">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  className="border-border/60 data-[state=checked]:bg-accent data-[state=checked]:border-accent"
                />
              </FormControl>
              <FormLabel className="text-sm text-muted-foreground font-normal cursor-pointer">
                {t.gdpr} *
              </FormLabel>
            </FormItem>
          )}
        />
        <FormMessage>{form.formState.errors.gdprSouhlas?.message}</FormMessage>

        <FormPrivacyNotice 
          showMarketingCheckbox={true}
          marketingChecked={marketingConsent}
          onMarketingChange={setMarketingConsent}
        />

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-display tracking-wide"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {t.submitting}
            </>
          ) : (
            t.submit
          )}
        </Button>
      </form>
    </Form>
  );
};
