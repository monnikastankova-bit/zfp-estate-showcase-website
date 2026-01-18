import { z } from "zod";

const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;

// Step 1: Contact info
export const originStep1Schema = z.object({
  fullName: z.string().min(2, "Jméno musí mít alespoň 2 znaky"),
  email: z.string()
    .min(1, "Vyplňte prosím e-mail.")
    .email("Zadejte prosím kompletní e-mail ve formátu např. jana@firma.cz."),
  phone: z.string().regex(phoneRegex, "Zadejte platné telefonní číslo"),
  company: z.string().optional(),
  role: z.string().optional(),
  note: z.string().optional(),
  // Honeypot
  website: z.string().max(0, "").optional(),
});

// Step 2: Project info
export const originStep2Schema = z.object({
  // Basic
  projectName: z.string().optional(),
  purchaseSubject: z.string().optional(),
  purchasePrice: z.string().optional(),
  areaSize: z.string().optional(),
  
  // Locality
  localityDescription: z.string().optional(),
  
  // Ownership / KN-LV
  owner: z.string().optional(),
  municipality: z.string().optional(),
  cadastralArea: z.string().optional(),
  landRegistryNumber: z.string().optional(),
  parcelNumbers: z.string().optional(),
  
  // Zoning
  zoningPlanUse: z.string().optional(),
  zoningStudyRequired: z.boolean().nullable().optional(),
  zoningDecision: z.boolean().nullable().optional(),
  buildingPermit: z.boolean().nullable().optional(),
  
  // Project intent
  projectIntentDescription: z.string().optional(),
  
  // Documents
  hasProjectDocumentation: z.boolean().nullable().optional(),
  hasAuthoritiesStatements: z.boolean().nullable().optional(),
  hasIssuedDecisions: z.boolean().nullable().optional(),
  hasOngoingProceedings: z.boolean().nullable().optional(),
  
  // Budgets
  hasBudgets: z.boolean().nullable().optional(),
  
  // Additional
  additionalInfo: z.string().optional(),
  
  // GDPR
  gdprConsent: z.boolean().refine((val) => val === true, {
    message: "Musíte souhlasit se zpracováním osobních údajů",
  }),
  
  // Marketing
  marketingConsent: z.boolean().optional(),
});

export const originFullSchema = originStep1Schema.merge(originStep2Schema.omit({ gdprConsent: true, marketingConsent: true })).extend({
  gdprConsent: z.boolean(),
  marketingConsent: z.boolean().optional(),
});

export type OriginStep1Data = z.infer<typeof originStep1Schema>;
export type OriginStep2Data = z.infer<typeof originStep2Schema>;
export type OriginFullData = z.infer<typeof originFullSchema>;
