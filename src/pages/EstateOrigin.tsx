import { useState } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AccessRequestForm } from "@/components/forms/AccessRequestForm";
import { OriginOpportunityForm } from "@/components/forms/OriginOpportunityForm";
import { OriginEntryCards } from "@/components/origin/OriginEntryCards";
import { MarketTrendChart } from "@/components/origin/MarketTrendChart";
import { useT } from "@/i18n/useT";
import { Shield, Clock, Users } from "lucide-react";
import { SectionRail } from "@/components/ui/SectionRail";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ScrollToTopButton } from "@/components/ui/ScrollToTopButton";

const originSections = [
  { id: "benefits", label: "Výhody" },
  { id: "cooperation-form", label: "Spolupráce" },
  { id: "opportunity-form", label: "Příležitost" },
];

/**
 * ESTATE ORIGIN — Partnership & Cooperation Program
 * For partners: developers, investors, suppliers, agents who want to collaborate.
 */

const ACCENT_COLOR = "#C4A86C";
const ACCENT_HOVER_BG = "rgba(196, 168, 108, 0.04)";

// Thin-line SVG Icons
const ICON_SIZE = 22;

const PartnershipIcon = ({ isHovered }: { isHovered: boolean }) => (
  <svg 
    width={ICON_SIZE} 
    height={ICON_SIZE} 
    viewBox="0 0 48 48" 
    fill="none"
    style={{ 
      color: isHovered ? ACCENT_COLOR : "#A09A94",
      opacity: isHovered ? 1 : 0.7,
      transition: "color 350ms ease-out, opacity 350ms ease-out",
    }}
  >
    <path d="M14 28 L24 20 L34 28" stroke="currentColor" strokeWidth="0.75" fill="none" />
    <rect x="10" y="28" width="28" height="12" stroke="currentColor" strokeWidth="0.75" />
    <line x1="18" y1="28" x2="18" y2="40" stroke="currentColor" strokeWidth="0.75" />
    <line x1="30" y1="28" x2="30" y2="40" stroke="currentColor" strokeWidth="0.75" />
  </svg>
);

const InvestmentIcon = ({ isHovered }: { isHovered: boolean }) => (
  <svg 
    width={ICON_SIZE} 
    height={ICON_SIZE} 
    viewBox="0 0 48 48" 
    fill="none"
    style={{ 
      color: isHovered ? ACCENT_COLOR : "#A09A94",
      opacity: isHovered ? 1 : 0.7,
      transition: "color 350ms ease-out, opacity 350ms ease-out",
    }}
  >
    <line x1="8" y1="40" x2="8" y2="8" stroke="currentColor" strokeWidth="0.75" />
    <line x1="8" y1="40" x2="40" y2="40" stroke="currentColor" strokeWidth="0.75" />
    <path d="M12 34 L20 26 L28 30 L36 16" stroke="currentColor" strokeWidth="0.75" fill="none" />
    <circle cx="20" cy="26" r="1.5" fill="currentColor" />
    <circle cx="28" cy="30" r="1.5" fill="currentColor" />
    <circle cx="36" cy="16" r="1.5" fill="currentColor" />
  </svg>
);

const SupportIcon = ({ isHovered }: { isHovered: boolean }) => (
  <svg 
    width={ICON_SIZE} 
    height={ICON_SIZE} 
    viewBox="0 0 48 48" 
    fill="none"
    style={{ 
      color: isHovered ? ACCENT_COLOR : "#A09A94",
      opacity: isHovered ? 1 : 0.7,
      transition: "color 350ms ease-out, opacity 350ms ease-out",
    }}
  >
    <circle cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="0.75" />
    <circle cx="24" cy="24" r="6" stroke="currentColor" strokeWidth="0.75" />
    <line x1="24" y1="10" x2="24" y2="18" stroke="currentColor" strokeWidth="0.75" />
    <line x1="24" y1="30" x2="24" y2="38" stroke="currentColor" strokeWidth="0.75" />
    <line x1="10" y1="24" x2="18" y2="24" stroke="currentColor" strokeWidth="0.75" />
    <line x1="30" y1="24" x2="38" y2="24" stroke="currentColor" strokeWidth="0.75" />
  </svg>
);

const NetworkIcon = ({ isHovered }: { isHovered: boolean }) => (
  <svg 
    width={ICON_SIZE} 
    height={ICON_SIZE} 
    viewBox="0 0 48 48" 
    fill="none"
    style={{ 
      color: isHovered ? ACCENT_COLOR : "#A09A94",
      opacity: isHovered ? 1 : 0.7,
      transition: "color 350ms ease-out, opacity 350ms ease-out",
    }}
  >
    <circle cx="24" cy="14" r="4" stroke="currentColor" strokeWidth="0.75" />
    <circle cx="14" cy="32" r="4" stroke="currentColor" strokeWidth="0.75" />
    <circle cx="34" cy="32" r="4" stroke="currentColor" strokeWidth="0.75" />
    <line x1="22" y1="17" x2="16" y2="29" stroke="currentColor" strokeWidth="0.75" />
    <line x1="26" y1="17" x2="32" y2="29" stroke="currentColor" strokeWidth="0.75" />
    <line x1="18" y1="32" x2="30" y2="32" stroke="currentColor" strokeWidth="0.75" />
  </svg>
);

const PipelineIcon = ({ isHovered }: { isHovered: boolean }) => (
  <svg 
    width={ICON_SIZE} 
    height={ICON_SIZE} 
    viewBox="0 0 48 48" 
    fill="none"
    style={{ 
      color: isHovered ? ACCENT_COLOR : "#A09A94",
      opacity: isHovered ? 1 : 0.7,
      transition: "color 350ms ease-out, opacity 350ms ease-out",
    }}
  >
    <rect x="8" y="10" width="10" height="10" stroke="currentColor" strokeWidth="0.75" />
    <rect x="19" y="14" width="10" height="10" stroke="currentColor" strokeWidth="0.75" />
    <rect x="30" y="18" width="10" height="10" stroke="currentColor" strokeWidth="0.75" />
    <line x1="8" y1="36" x2="40" y2="36" stroke="currentColor" strokeWidth="0.75" />
    <line x1="13" y1="20" x2="13" y2="36" stroke="currentColor" strokeWidth="0.75" />
    <line x1="24" y1="24" x2="24" y2="36" stroke="currentColor" strokeWidth="0.75" />
    <line x1="35" y1="28" x2="35" y2="36" stroke="currentColor" strokeWidth="0.75" />
  </svg>
);

const CoordinationIcon = ({ isHovered }: { isHovered: boolean }) => (
  <svg 
    width={ICON_SIZE} 
    height={ICON_SIZE} 
    viewBox="0 0 48 48" 
    fill="none"
    style={{ 
      color: isHovered ? ACCENT_COLOR : "#A09A94",
      opacity: isHovered ? 1 : 0.7,
      transition: "color 350ms ease-out, opacity 350ms ease-out",
    }}
  >
    <rect x="10" y="10" width="28" height="28" stroke="currentColor" strokeWidth="0.75" />
    <line x1="10" y1="18" x2="38" y2="18" stroke="currentColor" strokeWidth="0.75" />
    <line x1="10" y1="26" x2="38" y2="26" stroke="currentColor" strokeWidth="0.75" />
    <line x1="10" y1="34" x2="38" y2="34" stroke="currentColor" strokeWidth="0.75" />
    <line x1="18" y1="10" x2="18" y2="38" stroke="currentColor" strokeWidth="0.75" />
    <line x1="26" y1="10" x2="26" y2="38" stroke="currentColor" strokeWidth="0.75" />
  </svg>
);

interface BenefitCardProps {
  icon: (props: { isHovered: boolean }) => React.ReactNode;
  title: string;
  description: string;
  index: number;
}

const BenefitCard = ({ icon: Icon, title, description, index }: BenefitCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative p-5 lg:p-6 h-full min-h-[140px] lg:min-h-[160px] flex flex-col cursor-default"
      style={{
        backgroundColor: isHovered ? ACCENT_HOVER_BG : "#FFFFFF",
        border: isHovered 
          ? "1px solid rgba(196, 168, 108, 0.18)" 
          : "1px solid rgba(0, 0, 0, 0.06)",
        transition: "background-color 350ms ease-out, border-color 350ms ease-out",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="mb-3 flex items-start">
        <Icon isHovered={isHovered} />
      </div>

      <h4 
        className="font-display text-base lg:text-[17px] tracking-tight mb-1.5 normal-case leading-snug"
        style={{ color: "#2C2825", letterSpacing: "0.01em" }}
      >
        {title}
      </h4>

      <div className="relative h-[1px] mb-2 overflow-hidden">
        <div 
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            height: "100%",
            width: isHovered ? "50%" : "0%",
            backgroundColor: ACCENT_COLOR,
            opacity: isHovered ? 0.65 : 0,
            transition: "width 350ms ease-out, opacity 250ms ease-out",
          }}
        />
      </div>

      <p 
        className="font-body text-[13px] flex-grow line-clamp-3"
        style={{ color: "#6B665F", lineHeight: 1.55 }}
      >
        {description}
      </p>
    </motion.div>
  );
};

const cz = {
  hero: "Partnerská spolupráce pro developery, investory a obchodní partnery. Budujeme dlouhodobé vztahy založené na důvěře a společných úspěších.",
  formTitle: "Zahájit spolupráci",
  benefit1Title: "Strategické partnerství",
  benefit1Desc: "Dlouhodobá spolupráce s přístupem k novým developerským příležitostem",
  benefit2Title: "Co-investment možnosti",
  benefit2Desc: "Příležitosti pro společné investice a partnerské projekty",
  benefit3Title: "Profesionální podpora",
  benefit3Desc: "Dedikovaný tým pro veškerou komunikaci a koordinaci projektů",
  benefit4Title: "Síť kontaktů",
  benefit4Desc: "Přístup k naší síti developerů, investorů a odborníků v oboru",
  benefit5Title: "Pipeline projektů",
  benefit5Desc: "Přednostní informace o připravovaných projektech a příležitostech",
  benefit6Title: "Projektová koordinace",
  benefit6Desc: "Společné řízení a kontrola realizace projektů",
  benefitsLabel: "Výhody spolupráce",
  investmentHeading: "Máte pro nás investiční příležitost?",
  investmentIntro: "Vyplňte dotazník a náš tým vaši nabídku posoudí. Rádi s vámi probereme možnosti spolupráce.",
  discretely: "Diskrétně",
  fastReview: "Rychlé posouzení",
  teamResponse: "Odpověď týmu",
};

const EstateOrigin = () => {
  const t = useT("estate-origin", cz);
  
  const benefits = [
    { icon: PartnershipIcon, title: t("benefit1Title"), description: t("benefit1Desc") },
    { icon: InvestmentIcon, title: t("benefit2Title"), description: t("benefit2Desc") },
    { icon: SupportIcon, title: t("benefit3Title"), description: t("benefit3Desc") },
    { icon: NetworkIcon, title: t("benefit4Title"), description: t("benefit4Desc") },
    { icon: PipelineIcon, title: t("benefit5Title"), description: t("benefit5Desc") },
    { icon: CoordinationIcon, title: t("benefit6Title"), description: t("benefit6Desc") },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <SectionRail sections={originSections} />

      {/* Hero - Compact */}
      <section className="pt-24 lg:pt-32 pb-8 bg-ivory">
        <div className="container-luxury">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-[940px] mx-auto text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-6 lg:w-8 h-[1px]" style={{ backgroundColor: ACCENT_COLOR, opacity: 0.35 }} />
            </div>
            <h1 className="text-foreground text-xl md:text-2xl lg:text-[1.75rem] font-display uppercase tracking-normal leading-snug mb-4">
              Estate Origin
            </h1>
            <p className="text-sm md:text-base text-foreground/75 font-body font-light leading-relaxed max-w-[940px] mx-auto">
              {t("hero")}
            </p>
          </motion.div>
          
          {/* Chart as primary visual argument */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="max-w-[940px] mx-auto"
          >
            <MarketTrendChart />
          </motion.div>
          
          <OriginEntryCards />
        </div>
      </section>

      {/* Section divider */}
      <div className="container-luxury">
        <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      {/* Benefits Grid - Informational (non-clickable) */}
      <ScrollReveal>
        <section className="py-10 lg:py-14 scroll-target" id="benefits">
          <div className="container-luxury">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6 font-body">
              {t("benefitsLabel")}
            </p>
            <div 
              className="grid grid-cols-1 md:grid-cols-2 gap-[1px]" 
              style={{ backgroundColor: "rgba(0, 0, 0, 0.04)" }}
            >
              {benefits.map((benefit, index) => (
                <BenefitCard key={index} {...benefit} index={index} />
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Form Section - Original Cooperation Form */}
      <ScrollReveal delay={100}>
        <section 
          className="py-16 lg:py-20 bg-ivory scroll-target" 
          id="cooperation-form"
        >
          <div className="container-luxury">
            <div className="max-w-xl mx-auto">
              <div 
                id="cooperate-form" 
                className="bg-white p-8 lg:p-10 border border-border/30"
                style={{ scrollMarginTop: "92px" }}
              >
                <h3 className="text-foreground text-xl font-display tracking-wide mb-6">{t("formTitle")}</h3>
                <AccessRequestForm section="EstateOrigin" />
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Investment Opportunity Form Section */}
      <ScrollReveal delay={100}>
        <section className="py-16 lg:py-24 bg-white scroll-target" id="opportunity-form">
          <div className="container-luxury">
            <div className="max-w-2xl mx-auto">
              <div 
                id="investment-hero" 
                className="text-center mb-10"
              >
                <h2 
                  id="investment-heading"
                  className="font-display text-2xl md:text-3xl text-zinc-900 mb-4"
                  style={{ scrollMarginTop: "92px" }}
                >
                  {t("investmentHeading")}
                </h2>
                <p 
                  id="investment-intro"
                  className="text-zinc-600 mb-6 max-w-lg mx-auto"
                  style={{ scrollMarginTop: "92px" }}
                >
                  {t("investmentIntro")}
                </p>
                
                {/* Mini benefits */}
                <div className="flex flex-wrap justify-center gap-6 text-sm text-zinc-500">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-[#C4A86C]" />
                    <span>{t("discretely")}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#C4A86C]" />
                    <span>{t("fastReview")}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#C4A86C]" />
                    <span>{t("teamResponse")}</span>
                  </div>
                </div>
              </div>

              <div 
                id="investment-form"
                className="bg-zinc-50 border border-zinc-200 rounded-xl p-6 md:p-10"
                style={{ scrollMarginTop: "92px" }}
              >
                <OriginOpportunityForm />
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollToTopButton showAfter={400} />

      <Footer />
    </div>
  );
};

export default EstateOrigin;
