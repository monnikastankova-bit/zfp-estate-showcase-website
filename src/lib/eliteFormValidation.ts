import { z } from "zod";

export const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;

export const eliteVipRequestSchema = z.object({
  jmeno: z.string().min(2, "Jméno musí mít alespoň 2 znaky"),
  email: z.string()
    .min(1, "Vyplňte prosím e-mail.")
    .email("Zadejte prosím kompletní e-mail ve formátu např. jana@firma.cz."),
  telefon: z.string().regex(phoneRegex, "Zadejte platné telefonní číslo"),
  typKlienta: z.string().min(1, "Vyberte typ klienta"),
  investicniRozsah: z.string().min(1, "Vyberte investiční rozsah"),
  preferovanaLokace: z.string().optional(),
  zprava: z.string().optional(),
  gdprSouhlas: z.boolean().refine((val) => val === true, {
    message: "Musíte souhlasit se zpracováním osobních údajů",
  }),
  // Honeypot
  website: z.string().max(0, "").optional(),
});

export type EliteVipRequestData = z.infer<typeof eliteVipRequestSchema>;
