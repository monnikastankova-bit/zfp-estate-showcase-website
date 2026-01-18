import { z } from "zod";

// Common validation schemas

export const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;

export const contactFormSchema = z.object({
  jmeno: z.string().min(2, "Jméno musí mít alespoň 2 znaky"),
  email: z.string()
    .min(1, "Vyplňte prosím e-mail.")
    .email("Zadejte prosím kompletní e-mail ve formátu např. jana@firma.cz."),
  telefon: z.string().regex(phoneRegex, "Zadejte platné telefonní číslo").optional().or(z.literal("")),
  tema: z.string().min(1, "Vyberte téma"),
  zprava: z.string().min(10, "Zpráva musí mít alespoň 10 znaků"),
  gdprSouhlas: z.boolean().refine((val) => val === true, {
    message: "Musíte souhlasit se zpracováním osobních údajů",
  }),
  // Honeypot field - should stay empty
  website: z.string().max(0, "").optional(),
});

export const projectInterestSchema = z.object({
  jmeno: z.string().min(2, "Jméno musí mít alespoň 2 znaky"),
  email: z.string()
    .min(1, "Vyplňte prosím e-mail.")
    .email("Zadejte prosím kompletní e-mail ve formátu např. jana@firma.cz."),
  telefon: z.string().regex(phoneRegex, "Zadejte platné telefonní číslo"),
  zprava: z.string().optional(),
  gdprSouhlas: z.boolean().refine((val) => val === true, {
    message: "Musíte souhlasit se zpracováním osobních údajů",
  }),
  // Hidden fields
  projectId: z.string().optional(),
  projectSlug: z.string().optional(),
  jazyk: z.string().default("cs"),
  // Honeypot
  website: z.string().max(0, "").optional(),
});

export const accessRequestSchema = z.object({
  jmeno: z.string().min(2, "Jméno musí mít alespoň 2 znaky"),
  email: z.string()
    .min(1, "Vyplňte prosím e-mail.")
    .email("Zadejte prosím kompletní e-mail ve formátu např. jana@firma.cz."),
  telefon: z.string().regex(phoneRegex, "Zadejte platné telefonní číslo").optional().or(z.literal("")),
  spolecnost: z.string().optional(),
  zprava: z.string().min(5, "Zpráva musí mít alespoň 5 znaků"),
  gdprSouhlas: z.boolean().refine((val) => val === true, {
    message: "Musíte souhlasit se zpracováním osobních údajů",
  }),
  // Hidden fields
  section: z.enum(["EstateOrigin", "EstateElite"]),
  jazyk: z.string().default("cs"),
  // Honeypot
  website: z.string().max(0, "").optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
export type ProjectInterestFormData = z.infer<typeof projectInterestSchema>;
export type AccessRequestFormData = z.infer<typeof accessRequestSchema>;
