import React, { createContext, useContext, useMemo } from "react";

export type Lang = "cz" | "en" | "de" | "pl";

type LanguageContextValue = {
  lang: Lang;
  isMaster: boolean;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const value = useMemo(
    () => ({
      lang,
      isMaster: lang === "cz",
    }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}
