import { useState, useCallback, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Check, Upload, X, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { scrollToFormTop } from "@/lib/scrollUtils";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { originStep1Schema, originStep2Schema, type OriginStep1Data, type OriginStep2Data } from "@/lib/originFormValidation";
import { toast } from "sonner";
import { useT } from "@/i18n/useT";
import { useLang } from "@/i18n/LanguageContext";

const cz = {
  step1Label: "O vás",
  step2Label: "Projekt",
  fullName: "Jméno a příjmení",
  email: "E-mail",
  phone: "Telefon",
  company: "Společnost",
  yourRole: "Vaše role",
  selectRole: "Vyberte roli",
  note: "Poznámka",
  notePlaceholder: "Stručná poznámka...",
  continueToProject: "Pokračovat na dotazník projektu",
  roleOwner: "Vlastník",
  roleBroker: "Zprostředkovatel",
  roleDeveloper: "Developer",
  roleOther: "Jiný",
  yes: "Ano",
  no: "Ne",
  basicInfo: "Základní údaje",
  projectName: "Název projektu",
  projectNamePlaceholder: "Např. Rezidenční výstavba Ostrava",
  purchaseSubject: "Předmět koupě",
  purchaseSubjectPlaceholder: "Pozemky, budovy, projekt...",
  purchasePrice: "Kupní cena",
  purchasePricePlaceholder: "Např. 50 mil. Kč",
  areaSize: "Výměra",
  areaSizePlaceholder: "m²",
  localityDescription: "Popis lokality",
  localityDescriptionPlaceholder: "Krátký popis polohy a okolí...",
  owner: "Vlastník",
  ownerPlaceholder: "Jméno / společnost",
  location: "Lokalita",
  municipality: "Obec",
  cadastralArea: "Katastrální území",
  landRegistryNumber: "Číslo LV",
  parcelNumbers: "Parcelní čísla",
  zoning: "Územní plánování",
  zoningPlanUse: "Využití dle ÚP",
  zoningStudyRequired: "Je nutná územní studie?",
  zoningDecision: "Územní rozhodnutí",
  buildingPermit: "Stavební povolení",
  projectDetails: "Podrobnosti projektu",
  projectIntentDescription: "Popis záměru",
  projectIntentDescriptionPlaceholder: "Co plánujete realizovat...",
  hasProjectDocumentation: "Projektová dokumentace",
  hasAuthoritiesStatements: "Vyjádření dotčených orgánů",
  hasIssuedDecisions: "Vydaná rozhodnutí",
  hasOngoingProceedings: "Probíhající řízení",
  hasBudgets: "Rozpočty / kalkulace",
  additionalInfo: "Doplňující informace",
  additionalInfoPlaceholder: "Další relevantní informace...",
  attachments: "Přílohy",
  attachmentsHint: "PDF, DOC, XLS, JPG, PNG (max 20 MB/soubor, max 10 souborů)",
  gdprConsent: "Souhlasím se zpracováním osobních údajů dle",
  gdpr: "GDPR",
  marketingConsent: "Souhlasím se zasíláním obchodních sdělení",
  submit: "Odeslat nabídku",
  submitting: "Odesílám...",
  back: "Zpět",
  successTitle: "Děkujeme za váš zájem",
  successMessage: "Vaše investiční příležitost byla úspěšně odeslána k posouzení.",
  successEmailPrefix: "Ozveme se vám na e-mail",
  projectLabel: "Projekt",
  unsupportedFormat: "Nepodporovaný formát",
  fileTooLarge: "Soubor příliš velký",
  maxFiles: "Maximálně",
  files: "souborů",
};

const ALLOWED_FILE_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "image/jpeg",
  "image/png",
];
const MAX_FILE_SIZE = 20 * 1024 * 1024; // 20MB
const MAX_FILES = 10;

const roleOptions = [
  { value: "owner", label: "Vlastník" },
  { value: "broker", label: "Zprostředkovatel" },
  { value: "developer", label: "Developer" },
  { value: "other", label: "Jiný" },
];

interface StepIndicatorProps {
  currentStep: number;
}

const StepIndicator = ({ currentStep }: StepIndicatorProps) => (
  <div className="flex items-center justify-center gap-3 mb-8">
    <div className="flex items-center gap-2">
      <div 
        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
          currentStep >= 1 ? "bg-[#C4A86C] text-white" : "bg-zinc-200 text-zinc-500"
        }`}
      >
        {currentStep > 1 ? <Check className="w-4 h-4" /> : "1"}
      </div>
      <span className={`text-sm ${currentStep >= 1 ? "text-zinc-900" : "text-zinc-400"}`}>O vás</span>
    </div>
    <div className={`w-12 h-[1px] ${currentStep >= 2 ? "bg-[#C4A86C]" : "bg-zinc-200"}`} />
    <div className="flex items-center gap-2">
      <div 
        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
          currentStep >= 2 ? "bg-[#C4A86C] text-white" : "bg-zinc-200 text-zinc-500"
        }`}
      >
        2
      </div>
      <span className={`text-sm ${currentStep >= 2 ? "text-zinc-900" : "text-zinc-400"}`}>Projekt</span>
    </div>
  </div>
);

interface YesNoFieldProps {
  value: boolean | null | undefined;
  onChange: (val: boolean | null) => void;
  label: string;
}

const YesNoField = ({ value, onChange, label }: YesNoFieldProps) => (
  <div className="flex flex-col gap-2">
    <Label className="text-sm text-zinc-700">{label}</Label>
    <RadioGroup
      value={value === true ? "yes" : value === false ? "no" : ""}
      onValueChange={(v) => onChange(v === "yes" ? true : v === "no" ? false : null)}
      className="flex gap-4"
    >
      <div className="flex items-center gap-2">
        <RadioGroupItem value="yes" id={`${label}-yes`} />
        <Label htmlFor={`${label}-yes`} className="text-sm cursor-pointer">Ano</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="no" id={`${label}-no`} />
        <Label htmlFor={`${label}-no`} className="text-sm cursor-pointer">Ne</Label>
      </div>
    </RadioGroup>
  </div>
);

export const OriginOpportunityForm = () => {
  const formTopRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [step1Data, setStep1Data] = useState<OriginStep1Data | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [submittedData, setSubmittedData] = useState<{projectName?: string; email?: string} | null>(null);

  const step1Form = useForm<OriginStep1Data>({
    resolver: zodResolver(originStep1Schema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      company: "",
      role: "",
      note: "",
      website: "",
    },
  });

  const step2Form = useForm<OriginStep2Data>({
    resolver: zodResolver(originStep2Schema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {
      projectName: "",
      purchaseSubject: "",
      purchasePrice: "",
      areaSize: "",
      localityDescription: "",
      owner: "",
      municipality: "",
      cadastralArea: "",
      landRegistryNumber: "",
      parcelNumbers: "",
      zoningPlanUse: "",
      zoningStudyRequired: null,
      zoningDecision: null,
      buildingPermit: null,
      projectIntentDescription: "",
      hasProjectDocumentation: null,
      hasAuthoritiesStatements: null,
      hasIssuedDecisions: null,
      hasOngoingProceedings: null,
      hasBudgets: null,
      additionalInfo: "",
      gdprConsent: false,
      marketingConsent: false,
    },
  });


  const handleStep1Submit = async (data: OriginStep1Data) => {
    // Honeypot check
    if (data.website && data.website.length > 0) {
      console.log("Bot detected");
      return;
    }
    
    // Validate all required fields before proceeding
    const isValid = await step1Form.trigger(["fullName", "email", "phone"]);
    if (!isValid) {
      return;
    }
    
    setStep1Data(data);
    setStep(2);
    // Scroll to investment intro text after DOM updates (above the stepper)
    requestAnimationFrame(() => {
      scrollToFormTop("investment-intro");
    });
  };

  const handleGoBack = useCallback(() => {
    setStep(1);
    requestAnimationFrame(() => {
      scrollToFormTop("investment-intro");
    });
  }, []);

  const handleFileAdd = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFiles = Array.from(e.target.files || []);
    const validFiles: File[] = [];
    
    for (const file of newFiles) {
      if (!ALLOWED_FILE_TYPES.includes(file.type)) {
        toast.error(`Nepodporovaný formát: ${file.name}`);
        continue;
      }
      if (file.size > MAX_FILE_SIZE) {
        toast.error(`Soubor příliš velký: ${file.name} (max 20MB)`);
        continue;
      }
      validFiles.push(file);
    }

    const totalFiles = files.length + validFiles.length;
    if (totalFiles > MAX_FILES) {
      toast.error(`Maximálně ${MAX_FILES} souborů`);
      setFiles([...files, ...validFiles.slice(0, MAX_FILES - files.length)]);
    } else {
      setFiles([...files, ...validFiles]);
    }
    
    e.target.value = "";
  };

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const handleStep2Submit = async (data: OriginStep2Data) => {
    if (!step1Data) return;
    
    setIsSubmitting(true);
    
    // TEMPORARY: Disabled backend submission for pre-launch
    // Simulate a short delay for UX
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Show local success message only - no network requests, no database writes
    setSubmittedData({ projectName: data.projectName, email: step1Data.email });
    setFormSuccess(true);
    setIsSubmitting(false);
    requestAnimationFrame(() => {
      scrollToFormTop("investment-form");
    });
    
    // TODO: Re-enable backend submission after secure server integration
    // Original code included:
    // - File uploads to supabase.storage
    // - Database insert to origin_submissions table
    // - Email notification via send-origin-email edge function
  };

  if (formSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-12"
      >
        <div className="w-16 h-16 bg-[#C4A86C]/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check className="w-8 h-8 text-[#C4A86C]" />
        </div>
        <h3 className="font-display text-2xl text-zinc-900 mb-3">Děkujeme za váš zájem</h3>
        <p className="text-zinc-600 mb-6">
          Vaše investiční příležitost byla úspěšně odeslána k posouzení.
          <br />Ozveme se vám na e-mail <strong>{submittedData?.email}</strong>.
        </p>
        {submittedData?.projectName && (
          <p className="text-sm text-zinc-500">
            Projekt: {submittedData.projectName}
          </p>
        )}
      </motion.div>
    );
  }

  return (
    <div className="w-full" ref={formTopRef}>
      <StepIndicator currentStep={step} />

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
          >
            <Form {...step1Form}>
              <form onSubmit={step1Form.handleSubmit(handleStep1Submit)} className="space-y-5">
                {/* Honeypot */}
                <div className="hidden">
                  <input {...step1Form.register("website")} tabIndex={-1} autoComplete="off" />
                </div>

                <FormField
                  control={step1Form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm text-zinc-700">Jméno a příjmení *</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          placeholder="Jan Novák"
                          className="bg-white border-zinc-200 focus:border-[#C4A86C] focus:ring-[#C4A86C]/20 text-[15px]"
                        />
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={step1Form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm text-zinc-700">E-mail *</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          type="email"
                          autoComplete="email"
                          inputMode="email"
                          placeholder="jan@example.cz"
                          onBlur={() => {
                            field.onBlur();
                            step1Form.trigger("email");
                          }}
                          className="bg-white border-zinc-200 focus:border-[#C4A86C] focus:ring-[#C4A86C]/20 text-[15px]"
                        />
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={step1Form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm text-zinc-700">Telefon *</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          placeholder="+420 123 456 789"
                          className="bg-white border-zinc-200 focus:border-[#C4A86C] focus:ring-[#C4A86C]/20 text-[15px]"
                        />
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={step1Form.control}
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm text-zinc-700">Společnost</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          placeholder="Název společnosti"
                          className="bg-white border-zinc-200 focus:border-[#C4A86C] focus:ring-[#C4A86C]/20 text-[15px]"
                        />
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={step1Form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm text-zinc-700">Vaše role</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-white border-zinc-200 focus:border-[#C4A86C] focus:ring-[#C4A86C]/20 text-[15px]">
                            <SelectValue placeholder="Vyberte roli" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {roleOptions.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={step1Form.control}
                  name="note"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm text-zinc-700">Poznámka</FormLabel>
                      <FormControl>
                        <Textarea 
                          {...field} 
                          placeholder="Stručná poznámka..."
                          rows={3}
                          className="bg-white border-zinc-200 focus:border-[#C4A86C] focus:ring-[#C4A86C]/20 text-[15px] resize-none"
                        />
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full bg-[#C4A86C] hover:bg-[#B09A60] text-white font-medium py-6"
                >
                  Pokračovat na dotazník projektu
                </Button>
              </form>
            </Form>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Form {...step2Form}>
              <form onSubmit={step2Form.handleSubmit(handleStep2Submit)} className="space-y-8">
                
                {/* Back button - moved to bottom with submit */}

                {/* Section: Basic Info */}
                <div className="space-y-4">
                  <h4 className="font-display text-lg text-zinc-900 border-b border-zinc-200 pb-2">Základní údaje</h4>
                  
                  <FormField
                    control={step2Form.control}
                    name="projectName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm text-zinc-700">Název projektu</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Např. Rezidenční výstavba Ostrava" className="bg-white border-zinc-200 text-[15px]" />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={step2Form.control}
                    name="purchaseSubject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm text-zinc-700">Předmět koupě</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Pozemky, budovy, projekt..." className="bg-white border-zinc-200 text-[15px]" />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={step2Form.control}
                      name="purchasePrice"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm text-zinc-700">Kupní cena</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Např. 50 mil. Kč" className="bg-white border-zinc-200 text-[15px]" />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={step2Form.control}
                      name="areaSize"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm text-zinc-700">Výměra</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Např. 5 000 m²" className="bg-white border-zinc-200 text-[15px]" />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Section: Locality */}
                <div className="space-y-4">
                  <h4 className="font-display text-lg text-zinc-900 border-b border-zinc-200 pb-2">Lokalita</h4>
                  <FormField
                    control={step2Form.control}
                    name="localityDescription"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm text-zinc-700">Popis lokality</FormLabel>
                        <FormControl>
                          <Textarea {...field} placeholder="Popište lokalitu, dostupnost, okolí..." rows={3} className="bg-white border-zinc-200 text-[15px] resize-none" />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>

                {/* Section: Ownership / KN */}
                <div className="space-y-4">
                  <h4 className="font-display text-lg text-zinc-900 border-b border-zinc-200 pb-2">Vlastnictví / Katastr nemovitostí</h4>
                  
                  <FormField
                    control={step2Form.control}
                    name="owner"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm text-zinc-700">Vlastník</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Jméno vlastníka" className="bg-white border-zinc-200 text-[15px]" />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={step2Form.control}
                      name="municipality"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm text-zinc-700">Obec</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Název obce" className="bg-white border-zinc-200 text-[15px]" />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={step2Form.control}
                      name="cadastralArea"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm text-zinc-700">Katastrální území</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Název k.ú." className="bg-white border-zinc-200 text-[15px]" />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={step2Form.control}
                      name="landRegistryNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm text-zinc-700">Číslo LV</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Např. 1234" className="bg-white border-zinc-200 text-[15px]" />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={step2Form.control}
                      name="parcelNumbers"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm text-zinc-700">Parcelní čísla</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Např. 123/1, 123/2" className="bg-white border-zinc-200 text-[15px]" />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Section: Zoning */}
                <div className="space-y-4">
                  <h4 className="font-display text-lg text-zinc-900 border-b border-zinc-200 pb-2">Územní plán</h4>
                  
                  <FormField
                    control={step2Form.control}
                    name="zoningPlanUse"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm text-zinc-700">Využití dle územního plánu</FormLabel>
                        <FormControl>
                          <Textarea {...field} placeholder="Popište využití dle ÚP..." rows={2} className="bg-white border-zinc-200 text-[15px] resize-none" />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FormField
                      control={step2Form.control}
                      name="zoningStudyRequired"
                      render={({ field }) => (
                        <YesNoField 
                          value={field.value} 
                          onChange={field.onChange} 
                          label="Vyžadována územní studie?" 
                        />
                      )}
                    />
                    <FormField
                      control={step2Form.control}
                      name="zoningDecision"
                      render={({ field }) => (
                        <YesNoField 
                          value={field.value} 
                          onChange={field.onChange} 
                          label="Územní rozhodnutí?" 
                        />
                      )}
                    />
                    <FormField
                      control={step2Form.control}
                      name="buildingPermit"
                      render={({ field }) => (
                        <YesNoField 
                          value={field.value} 
                          onChange={field.onChange} 
                          label="Stavební povolení?" 
                        />
                      )}
                    />
                  </div>
                </div>

                {/* Section: Project Intent */}
                <div className="space-y-4">
                  <h4 className="font-display text-lg text-zinc-900 border-b border-zinc-200 pb-2">Popis záměru</h4>
                  <FormField
                    control={step2Form.control}
                    name="projectIntentDescription"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Textarea {...field} placeholder="Popište svůj záměr, plánovanou výstavbu, etapizaci..." rows={4} className="bg-white border-zinc-200 text-[15px] resize-none" />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>

                {/* Section: Documents */}
                <div className="space-y-4">
                  <h4 className="font-display text-lg text-zinc-900 border-b border-zinc-200 pb-2">Dostupné doklady</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={step2Form.control}
                      name="hasProjectDocumentation"
                      render={({ field }) => (
                        <YesNoField value={field.value} onChange={field.onChange} label="Projektová dokumentace" />
                      )}
                    />
                    <FormField
                      control={step2Form.control}
                      name="hasAuthoritiesStatements"
                      render={({ field }) => (
                        <YesNoField value={field.value} onChange={field.onChange} label="Vyjádření dotčených orgánů" />
                      )}
                    />
                    <FormField
                      control={step2Form.control}
                      name="hasIssuedDecisions"
                      render={({ field }) => (
                        <YesNoField value={field.value} onChange={field.onChange} label="Vydaná rozhodnutí" />
                      )}
                    />
                    <FormField
                      control={step2Form.control}
                      name="hasOngoingProceedings"
                      render={({ field }) => (
                        <YesNoField value={field.value} onChange={field.onChange} label="Probíhající řízení" />
                      )}
                    />
                  </div>
                </div>

                {/* Section: Budgets */}
                <div className="space-y-4">
                  <h4 className="font-display text-lg text-zinc-900 border-b border-zinc-200 pb-2">Rozpočty</h4>
                  <FormField
                    control={step2Form.control}
                    name="hasBudgets"
                    render={({ field }) => (
                      <YesNoField value={field.value} onChange={field.onChange} label="Máte k dispozici rozpočty?" />
                    )}
                  />
                </div>

                {/* Section: Additional Info */}
                <div className="space-y-4">
                  <h4 className="font-display text-lg text-zinc-900 border-b border-zinc-200 pb-2">Doplňující informace</h4>
                  <FormField
                    control={step2Form.control}
                    name="additionalInfo"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Textarea {...field} placeholder="Další důležité informace..." rows={3} className="bg-white border-zinc-200 text-[15px] resize-none" />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>

                {/* Section: Attachments */}
                <div className="space-y-4">
                  <h4 className="font-display text-lg text-zinc-900 border-b border-zinc-200 pb-2">Přílohy</h4>
                  <p className="text-xs text-zinc-500">
                    Nahrajte až {MAX_FILES} souborů (PDF, DOC, XLS, JPG, PNG). Max 20 MB/soubor.
                  </p>
                  
                  <div className="border-2 border-dashed border-zinc-200 rounded-lg p-6 text-center hover:border-[#C4A86C]/50 transition-colors">
                    <label className="cursor-pointer">
                      <Upload className="w-8 h-8 text-zinc-400 mx-auto mb-2" />
                      <span className="text-sm text-zinc-600">Klikněte pro nahrání souborů</span>
                      <input
                        type="file"
                        multiple
                        accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png"
                        onChange={handleFileAdd}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {files.length > 0 && (
                    <ul className="space-y-2">
                      {files.map((file, i) => (
                        <li key={i} className="flex items-center justify-between bg-zinc-50 px-3 py-2 rounded text-sm">
                          <span className="truncate">{file.name}</span>
                          <button type="button" onClick={() => removeFile(i)} className="text-zinc-400 hover:text-red-500 ml-2">
                            <X className="w-4 h-4" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* GDPR Consent */}
                <div className="space-y-4 pt-4 border-t border-zinc-100">
                  <FormField
                    control={step2Form.control}
                    name="gdprConsent"
                    render={({ field }) => (
                      <FormItem className="flex items-start gap-3">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            className="mt-1"
                          />
                        </FormControl>
                        <div className="space-y-1">
                          <FormLabel className="text-sm text-zinc-700 font-normal cursor-pointer">
                            Souhlasím se zpracováním osobních údajů dle{" "}
                            <Link to="/gdpr" className="text-[#C4A86C] hover:underline">Zásad ochrany osobních údajů</Link> *
                          </FormLabel>
                          <FormMessage className="text-xs" />
                        </div>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={step2Form.control}
                    name="marketingConsent"
                    render={({ field }) => (
                      <FormItem className="flex items-start gap-3">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            className="mt-1"
                          />
                        </FormControl>
                        <FormLabel className="text-sm text-zinc-600 font-normal cursor-pointer">
                          Souhlasím se zasíláním marketingových sdělení
                        </FormLabel>
                      </FormItem>
                    )}
                  />
                </div>

                <div className="flex flex-col-reverse md:flex-row gap-3">
                  <Button 
                    type="button"
                    variant="outline"
                    onClick={handleGoBack}
                    className="md:flex-1 border-zinc-300 text-zinc-700 hover:bg-zinc-50 py-6"
                  >
                    ← Zpět
                  </Button>
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="md:flex-[2] bg-[#C4A86C] hover:bg-[#B09A60] text-white font-medium py-6"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Odesílám...
                      </>
                    ) : (
                      "Odeslat k posouzení"
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
