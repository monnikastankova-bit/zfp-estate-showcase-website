import { Link, useLocation, useNavigate } from "react-router-dom";
import { useLang } from "@/i18n/LanguageContext";
import { useT } from "@/i18n/useT";

const LANGS = ["cz", "en", "de", "pl"] as const;

const cz = {
  claim: "Stavíme s rozvahou.",
  copyright: "Všechna práva vyhrazena.",
  projekty: "Projekty",
  mapa: "Mapa",
  kontakt: "Kontakt",
  terms: "Podmínky",
  privacy: "Ochrana osobních údajů"
};

export const Footer = () => {
  const { lang } = useLang();
  const t = useT("footer", cz);
  const location = useLocation();
  const navigate = useNavigate();

  const changeLang = (newLang: string) => {
    const parts = location.pathname.split("/");
    parts[1] = newLang;
    navigate(parts.join("/") + location.search);
  };

  const navLinks = [
    { href: `/${lang}/projekty`, label: t("projekty") },
    { href: `/${lang}/mapa`, label: t("mapa") },
    { href: `/${lang}/estate-origin`, label: "Estate Origin" },
    { href: `/${lang}/estate-elite`, label: "Estate Elite" },
    { href: `/${lang}/kontakt`, label: t("kontakt") },
  ];

  const legalLinks = [
    { href: `/${lang}/gdpr`, label: "GDPR" },
    { href: `/${lang}/cookies`, label: "Cookies" },
    { href: `/${lang}/podminky`, label: t("terms") },
    { href: `/${lang}/zooz`, label: t("privacy") },
  ];

  return (
    <footer className="bg-ivory border-t border-stone/10">
      <div className="container-luxury py-8 lg:py-10">
        {/* Desktop: 3-column with center absolutely centered */}
        <div className="hidden lg:block relative">
          <div className="flex justify-between items-start">
            {/* LEFT: Brand + Claim + Email */}
            <div className="space-y-2 text-left">
              <span className="text-sm font-display tracking-[0.15em] uppercase text-charcoal block">
                ZFP Estate
              </span>
              <p className="text-xs text-stone/50 font-body">
                {t("claim")}
              </p>
              <a
                href="mailto:info@zfpestate.cz"
                className="text-xs text-stone/60 hover:text-charcoal transition-colors font-body block"
              >
                info@zfpestate.cz
              </a>
            </div>

            {/* RIGHT: Language Switcher */}
            <div className="flex items-center gap-2 text-[10px] font-body tracking-wide">
              {LANGS.map((l, idx) => (
                <span key={l} className="flex items-center gap-2">
                  <button
                    onClick={() => changeLang(l)}
                    className={`transition-colors duration-200 ${
                      lang === l
                        ? "text-charcoal font-medium"
                        : "text-stone/40 hover:text-charcoal"
                    }`}
                  >
                    {l.toUpperCase()}
                  </button>
                  {idx < LANGS.length - 1 && (
                    <span className="text-stone/20">·</span>
                  )}
                </span>
              ))}
            </div>
          </div>
          
          {/* CENTER: Navigation - absolutely centered */}
          <div className="absolute left-1/2 top-0 -translate-x-1/2 flex gap-x-7">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-xs text-stone/60 hover:text-charcoal transition-colors font-body whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile/Tablet: stacked layout */}
        <div className="lg:hidden space-y-6">
          {/* Brand + Email */}
          <div className="space-y-2 text-center">
            <span className="text-sm font-display tracking-[0.15em] uppercase text-charcoal block">
              ZFP Estate
            </span>
            <p className="text-xs text-stone/50 font-body">
              {t("claim")}
            </p>
            <a
              href="mailto:info@zfpestate.cz"
              className="text-xs text-stone/60 hover:text-charcoal transition-colors font-body block"
            >
              info@zfpestate.cz
            </a>
          </div>

          {/* Navigation */}
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-xs text-stone/60 hover:text-charcoal transition-colors font-body whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Language Switcher */}
          <div className="flex justify-center">
            <div className="flex items-center gap-2 text-[10px] font-body tracking-wide">
              {LANGS.map((l, idx) => (
                <span key={l} className="flex items-center gap-2">
                  <button
                    onClick={() => changeLang(l)}
                    className={`transition-colors duration-200 ${
                      lang === l
                        ? "text-charcoal font-medium"
                        : "text-stone/40 hover:text-charcoal"
                    }`}
                  >
                    {l.toUpperCase()}
                  </button>
                  {idx < LANGS.length - 1 && (
                    <span className="text-stone/20">·</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Legal Links - Centered */}
        <div className="mt-6 flex justify-center flex-wrap gap-x-3 gap-y-1">
          {legalLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-[10px] text-stone/40 hover:text-charcoal transition-colors font-body"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Copyright */}
        <div className="mt-5 pt-4 border-t border-stone/8">
          <p className="text-[10px] text-stone/30 text-center font-body tracking-wide">
            © {new Date().getFullYear()} ZFP Estate. {t("copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
};
