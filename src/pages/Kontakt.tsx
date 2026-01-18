import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ContactForm } from "@/components/forms/ContactForm";
import { useT } from "@/i18n/useT";
import { useLang } from "@/i18n/LanguageContext";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Instagram, Linkedin } from "lucide-react";
import budovaZfp from "@/assets/budova-zfp.png";

const cz = {
  title: "Kontakt",
  subtitle: "Máte otázky nebo zájem o spolupráci? Rádi se s vámi spojíme.",
  companyName: "ZFP ESTATE, s.r.o.",
  address1: "náměstí T. G. Masaryka 3048/10a",
  address2: "690 02 Břeclav",
  country: "Česká republika",
  ico: "IČO: 19950993",
  email: "info@zfpestate.cz",
  write: "Napište nám"
};

const Kontakt = () => {
  const t = useT("kontakt", cz);
  const { lang } = useLang();
  
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero - Two column: Address left, Image right */}
      <section className="pt-24 lg:pt-32 pb-8 bg-background">
        <div className="container-luxury">
          <ScrollReveal blur={false}>
            <div className="max-w-[940px] mb-6">
              <div className="line-accent mb-3" />
              <h1 className="text-foreground text-xl md:text-2xl lg:text-[1.75rem] font-display uppercase tracking-normal leading-snug mb-4">
                {t("title")}
              </h1>
              <p className="text-sm text-foreground/75 font-body font-light leading-relaxed">
                {t("subtitle")}
              </p>
            </div>
          </ScrollReveal>
          
          {/* Two-column grid: Address + Building Image */}
          <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] md:items-start gap-6 lg:gap-10 relative">
            {/* Left column - Company Info */}
            <div className="self-start">
              <ScrollReveal direction="left">
                <div className="space-y-4">
                  {/* Company Details */}
                  <div className="space-y-1">
                    <h2 className="text-foreground text-lg font-display tracking-wide mb-2">
                      {t("companyName")}
                    </h2>
                    <p className="text-foreground/80 font-body text-sm">
                      {t("address1")}
                    </p>
                    <p className="text-foreground/80 font-body text-sm">
                      {t("address2")}
                    </p>
                    <p className="text-foreground/80 font-body text-sm">
                      {t("country")}
                    </p>
                    <p className="text-foreground/70 font-body text-sm mt-2">
                      {t("ico")}
                    </p>
                  </div>

                  {/* Email */}
                  <div className="pt-2">
                    <span className="text-xs text-foreground/60 uppercase tracking-wider font-body block mb-1">
                      Email
                    </span>
                    <a
                      href={`mailto:${t("email")}`}
                      className="text-foreground hover:text-accent transition-colors font-body text-sm font-medium"
                    >
                      {t("email")}
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right column - Building Image */}
            <div className="hidden md:block self-start -mt-40">
              <img
                src={budovaZfp}
                alt="Budova ZFP Group"
                className="h-auto object-contain"
                style={{ 
                  maxWidth: "680px",
                  width: "100%",
                }}
              />
            </div>

            {/* Social Links - Desktop: vpravo vedle obrázku */}
            <div className="hidden lg:flex flex-col items-start gap-5 absolute right-0 xl:right-8 top-[15%]">
              <a
                href="https://instagram.com/zfpestate"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 transition-colors"
              >
                <Instagram 
                  size={20} 
                  strokeWidth={1.25} 
                  className="text-[hsl(38,35%,65%)] group-hover:text-[hsl(38,40%,55%)] transition-colors flex-shrink-0" 
                />
                <span className="text-[15px] font-body tracking-wide leading-relaxed text-foreground/55 group-hover:text-foreground/75 group-hover:underline group-hover:decoration-[hsl(38,35%,65%)] group-hover:underline-offset-4 transition-all">
                  @zfpestate
                </span>
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 transition-colors"
              >
                <Linkedin 
                  size={20} 
                  strokeWidth={1.25} 
                  className="text-[hsl(38,35%,65%)] group-hover:text-[hsl(38,40%,55%)] transition-colors flex-shrink-0" 
                />
                <span className="text-[15px] font-body tracking-wide leading-relaxed text-foreground/55 group-hover:text-foreground/75 group-hover:underline group-hover:decoration-[hsl(38,35%,65%)] group-hover:underline-offset-4 transition-all">
                  LinkedIn
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Social Links - Mobile & Tablet: centered, icon-focused, above form */}
      <section className="lg:hidden pb-8">
        <div className="container-luxury">
          <ScrollReveal>
            <div className="flex items-center justify-center gap-8">
              <a
                href="https://instagram.com/zfpestate"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-2 transition-all active:scale-95"
              >
                <div className="w-14 h-14 rounded-full bg-[hsl(38,35%,65%)]/10 flex items-center justify-center group-hover:bg-[hsl(38,35%,65%)]/20 transition-colors">
                  <Instagram 
                    size={28} 
                    strokeWidth={1.25} 
                    className="text-[hsl(38,35%,65%)] group-hover:text-[hsl(38,40%,55%)] transition-colors" 
                  />
                </div>
                <span className="text-xs font-body tracking-wide text-foreground/50 group-hover:text-foreground/70 transition-colors">
                  @zfpestate
                </span>
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-2 transition-all active:scale-95"
              >
                <div className="w-14 h-14 rounded-full bg-[hsl(38,35%,65%)]/10 flex items-center justify-center group-hover:bg-[hsl(38,35%,65%)]/20 transition-colors">
                  <Linkedin 
                    size={28} 
                    strokeWidth={1.25} 
                    className="text-[hsl(38,35%,65%)] group-hover:text-[hsl(38,40%,55%)] transition-colors" 
                  />
                </div>
                <span className="text-xs font-body tracking-wide text-foreground/50 group-hover:text-foreground/70 transition-colors">
                  LinkedIn
                </span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Content - Contact Form */}
      <section className="lg:-mt-28 pb-8 lg:pb-10 scroll-target" id="contact-form">
        <div className="container-luxury">
          <div className="max-w-2xl mx-auto">

            {/* Contact Form */}
            <ScrollReveal>
              <div className="bg-card p-5 lg:p-6 border border-border/30">
                <h3 className="text-foreground text-xs font-display tracking-wide mb-4">{t("write")}</h3>
                <ContactForm />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Kontakt;
