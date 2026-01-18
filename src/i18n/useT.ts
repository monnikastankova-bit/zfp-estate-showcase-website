import { useEffect, useState } from "react";
import { useLang } from "./LanguageContext";
import { translateRoute } from "./translateClient";

export function useT(routeKey: string, cz: Record<string, string>) {
  const { lang } = useLang();
  const [dict, setDict] = useState(cz);

  useEffect(() => {
    let active = true;

    (async () => {
      const translated = await translateRoute({
        targetLang: lang,
        routeKey,
        entries: cz,
      });
      if (active) setDict(translated);
    })();

    return () => {
      active = false;
    };
  }, [lang, routeKey]);

  return (key: string) => dict[key] || cz[key] || key;
}
