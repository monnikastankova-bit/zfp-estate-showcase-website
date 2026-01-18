import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import { useT } from "@/i18n/useT";
import { ScrollProgressBar } from "./ScrollProgressBar";

const LANGS = ["cz", "en", "de", "pl"] as const;

const cz = {
  projekty: "Projekty",
  mapa: "Mapa",
  kontakt: "Kontakt"
};

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang } = useLang();
  const t = useT("header", cz);
  const location = useLocation();
  const navigate = useNavigate();

  // Check if we're on a page with hero image
  const pathWithoutLang = location.pathname.replace(`/${lang}`, "") || "/";
  const isHeroPage = pathWithoutLang === "/" || pathWithoutLang === "";

  const navLinks = [
    { href: "/projekty", label: t("projekty") },
    { href: "/mapa", label: t("mapa") },
    { href: "/estate-origin", label: "Estate Origin" },
    { href: "/estate-elite", label: "Estate Elite" },
    { href: "/kontakt", label: t("kontakt") },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Use 50px threshold for smoother glass transition
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close language dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langOpen && !(e.target as Element).closest('.lang-dropdown')) {
        setLangOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [langOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const showDarkText = scrolled || !isHeroPage;

  const changeLang = (newLang: string) => {
    const parts = location.pathname.split("/");
    parts[1] = newLang;
    navigate(parts.join("/") + location.search);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          scrolled
            ? "border-b shadow-sm"
            : isHeroPage
            ? "bg-transparent border-b border-transparent"
            : "bg-white border-b border-border"
        }`}
        style={scrolled ? {
          background: "rgba(235, 228, 220, 0.18)",
          backdropFilter: "blur(14px) saturate(0.9)",
          WebkitBackdropFilter: "blur(14px) saturate(0.9)",
          borderColor: "rgba(255, 255, 255, 0.16)",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.04)",
        } : undefined}
      >
        <div className="w-full px-6 lg:px-16">
          <div className={`flex items-center justify-between transition-all duration-500 ${
            scrolled ? "h-16 lg:h-20" : "h-20 lg:h-24"
          }`}>
            {/* Logo */}
            <Link to={`/${lang}`} className="flex items-center flex-shrink-0">
              <span className={`text-xl lg:text-2xl font-display tracking-[0.18em] uppercase transition-colors duration-300 ${
                showDarkText ? "text-charcoal" : "text-white"
              }`}>
                ZFP Estate
              </span>
            </Link>

            {/* Desktop Navigation - hidden below 1024px */}
            <nav className="hidden lg:flex items-center gap-5 lg:gap-8">
              {navLinks.map((link) => {
                const fullHref = `/${lang}${link.href}`;
                const isActive = location.pathname === fullHref ||
                  (link.href !== "/" && location.pathname.startsWith(fullHref));
                
                return (
                  <Link
                    key={link.href}
                    to={fullHref}
                    className={`relative text-xs lg:text-sm font-body tracking-[0.12em] uppercase whitespace-nowrap transition-colors duration-300 py-1 ${
                      showDarkText
                        ? isActive
                          ? "text-charcoal"
                          : "text-warm-gray hover:text-charcoal"
                        : isActive
                          ? "text-white"
                          : "text-white/70 hover:text-white"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className={`absolute -bottom-0.5 left-0 right-0 h-px ${
                          showDarkText ? "bg-charcoal" : "bg-white"
                        }`}
                      />
                    )}
                  </Link>
                );
              })}
              
              {/* Language Switcher Dropdown - Desktop */}
              <div className="relative ml-3 lg:ml-4 lang-dropdown">
                <button
                  onClick={() => setLangOpen(!langOpen)}
                  className={`flex items-center gap-1.5 text-xs lg:text-sm tracking-wider transition-all duration-300 py-1.5 px-3 rounded-full ${
                    showDarkText
                      ? "bg-champagne/60 text-charcoal hover:bg-champagne"
                      : "bg-white/20 text-white hover:bg-white/30"
                  }`}
                >
                  {lang.toUpperCase()}
                  <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`} />
                </button>
                
                <AnimatePresence>
                  {langOpen && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: -4 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -4 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute top-full right-0 mt-3 z-50"
                    >
                      {/* Bubble arrow */}
                      <div className="absolute -top-2 right-4 w-4 h-4 bg-white rotate-45 border-l border-t border-border/50 shadow-sm" />
                      
                      {/* Bubble content */}
                      <div className="relative bg-white rounded-2xl shadow-xl border border-border/30 py-2 px-1 min-w-[80px] overflow-hidden">
                        {LANGS.map((l) => (
                          <button
                            key={l}
                            onClick={() => {
                              changeLang(l);
                              setLangOpen(false);
                            }}
                            className={`block w-full px-4 py-2.5 text-xs tracking-wider text-center rounded-xl transition-all duration-200 ${
                              lang === l
                                ? "text-charcoal bg-ivory font-medium"
                                : "text-muted-foreground hover:text-charcoal hover:bg-sand/50"
                            }`}
                          >
                            {l.toUpperCase()}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>

            {/* Mobile Navigation Controls - visible below 1024px */}
            <div className="flex lg:hidden items-center gap-4">
              {/* Language Switcher - Mobile */}
              <button
                onClick={() => setLangOpen(!langOpen)}
                className={`flex items-center gap-1 text-xs tracking-wider transition-all duration-300 py-1.5 px-2.5 rounded-full ${
                  showDarkText
                    ? "bg-champagne/60 text-charcoal"
                    : "bg-white/20 text-white"
                }`}
              >
                {lang.toUpperCase()}
                <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Hamburger Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(true)}
                className={`p-2 transition-colors duration-300 ${
                  showDarkText ? "text-charcoal" : "text-white"
                }`}
                aria-label="Otevřít menu"
              >
                <Menu size={24} strokeWidth={1} />
              </button>
            </div>

            {/* Mobile Language Dropdown */}
            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -4 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="lg:hidden absolute top-full right-6 mt-2 z-50 lang-dropdown"
                >
                  <div className="absolute -top-2 right-12 w-4 h-4 bg-white rotate-45 border-l border-t border-border/50 shadow-sm" />
                  <div className="relative bg-white rounded-2xl shadow-xl border border-border/30 py-2 px-1 min-w-[80px] overflow-hidden">
                    {LANGS.map((l) => (
                      <button
                        key={l}
                        onClick={() => {
                          changeLang(l);
                          setLangOpen(false);
                        }}
                        className={`block w-full px-4 py-2.5 text-xs tracking-wider text-center rounded-xl transition-all duration-200 ${
                          lang === l
                            ? "text-charcoal bg-ivory font-medium"
                            : "text-muted-foreground hover:text-charcoal hover:bg-sand/50"
                        }`}
                      >
                        {l.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        
        {/* Scroll Progress Indicator */}
        <ScrollProgressBar />
      </motion.header>

      {/* Mobile Fullscreen Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-[60] lg:hidden"
            style={{ backgroundColor: "hsl(40, 20%, 98%)" }}
          >
            {/* Close Button */}
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-6 right-6 p-2 text-charcoal transition-opacity hover:opacity-60"
              aria-label="Zavřít menu"
            >
              <X size={28} strokeWidth={1} />
            </button>

            {/* Logo in menu */}
            <div className="absolute top-6 left-6">
              <Link 
                to={`/${lang}`} 
                onClick={() => setMobileMenuOpen(false)}
                className="text-xl font-display tracking-[0.18em] uppercase text-charcoal"
              >
                ZFP Estate
              </Link>
            </div>

            {/* Menu Content - Centered */}
            <motion.nav
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
              className="h-full flex flex-col items-center justify-center gap-7"
            >
              {navLinks.map((link, index) => {
                const fullHref = `/${lang}${link.href}`;
                const isActive = location.pathname === fullHref ||
                  (link.href !== "/" && location.pathname.startsWith(fullHref));
                
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.15 + index * 0.05, ease: "easeOut" }}
                  >
                    <Link
                      to={fullHref}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`relative block font-display text-2xl tracking-[0.08em] transition-all duration-300 ${
                        isActive 
                          ? "text-charcoal" 
                          : "text-warm-gray hover:text-charcoal"
                      }`}
                    >
                      {link.label}
                      {isActive && (
                        <span className="absolute -bottom-2 left-0 right-0 h-px bg-[hsl(38,35%,65%)]" />
                      )}
                    </Link>
                  </motion.div>
                );
              })}

              {/* Language Switcher in Mobile Menu */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4, ease: "easeOut" }}
                className="flex items-center gap-3 mt-6 pt-6 border-t border-border/30"
              >
                {LANGS.map((l) => (
                  <button
                    key={l}
                    onClick={() => {
                      changeLang(l);
                      setMobileMenuOpen(false);
                    }}
                    className={`px-3 py-1.5 text-sm tracking-wider rounded-full transition-all duration-200 ${
                      lang === l
                        ? "bg-[hsl(38,35%,65%)] text-white font-medium"
                        : "text-warm-gray hover:text-charcoal hover:bg-sand/50"
                    }`}
                  >
                    {l.toUpperCase()}
                  </button>
                ))}
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
