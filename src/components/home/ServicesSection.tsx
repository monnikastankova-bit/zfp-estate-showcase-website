import { useState } from "react";
import { motion } from "framer-motion";
import { useT } from "@/i18n/useT";

/**
 * SERVICES SECTION — Editorial Grid
 * 
 * Design principles:
 * - Base: Pure white, no permanent tint
 * - Hover: Subtle acknowledgment, not attraction
 * - ONE accent color: Muted champagne gold
 * - Calm, architectural, editorial feel
 */

// Accent color: Muted champagne gold — elegant, warm, refined
const ACCENT_COLOR = "#C4A86C";
const ACCENT_HOVER_BG = "rgba(196, 168, 108, 0.04)"; // 4% opacity on hover

// Abstract architectural symbols - thin line SVGs
const ResidentialSymbol = ({ isHovered }: { isHovered: boolean }) => (
  <svg 
    width="44" 
    height="44" 
    viewBox="0 0 48 48" 
    fill="none"
    style={{ 
      color: isHovered ? ACCENT_COLOR : "#A09A94",
      opacity: isHovered ? 1 : 0.7,
      transition: "color 350ms ease-out, opacity 350ms ease-out",
    }}
  >
    <rect x="8" y="8" width="32" height="32" stroke="currentColor" strokeWidth="0.75" />
    <line x1="8" y1="20" x2="40" y2="20" stroke="currentColor" strokeWidth="0.75" />
    <line x1="8" y1="32" x2="40" y2="32" stroke="currentColor" strokeWidth="0.75" />
    <line x1="20" y1="8" x2="20" y2="40" stroke="currentColor" strokeWidth="0.75" />
    <line x1="32" y1="20" x2="32" y2="40" stroke="currentColor" strokeWidth="0.75" />
  </svg>
);

const InvestmentSymbol = ({ isHovered }: { isHovered: boolean }) => (
  <svg 
    width="44" 
    height="44" 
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
    <path 
      d="M12 34 L20 26 L28 30 L36 16" 
      stroke="currentColor" 
      strokeWidth="0.75"
      fill="none"
    />
    <circle cx="20" cy="26" r="1.5" fill="currentColor" />
    <circle cx="28" cy="30" r="1.5" fill="currentColor" />
    <circle cx="36" cy="16" r="1.5" fill="currentColor" />
  </svg>
);

const RealEstateSymbol = ({ isHovered }: { isHovered: boolean }) => (
  <svg 
    width="44" 
    height="44" 
    viewBox="0 0 48 48" 
    fill="none"
    style={{ 
      color: isHovered ? ACCENT_COLOR : "#A09A94",
      opacity: isHovered ? 1 : 0.7,
      transition: "color 350ms ease-out, opacity 350ms ease-out",
    }}
  >
    <rect x="10" y="6" width="28" height="36" stroke="currentColor" strokeWidth="0.75" />
    <line x1="16" y1="14" x2="32" y2="14" stroke="currentColor" strokeWidth="0.75" />
    <line x1="16" y1="20" x2="28" y2="20" stroke="currentColor" strokeWidth="0.75" />
    <line x1="16" y1="26" x2="32" y2="26" stroke="currentColor" strokeWidth="0.75" />
    <rect x="16" y="32" width="8" height="4" stroke="currentColor" strokeWidth="0.75" />
  </svg>
);

const ProjectSymbol = ({ isHovered }: { isHovered: boolean }) => (
  <svg 
    width="44" 
    height="44" 
    viewBox="0 0 48 48" 
    fill="none"
    style={{ 
      color: isHovered ? ACCENT_COLOR : "#A09A94",
      opacity: isHovered ? 1 : 0.7,
      transition: "color 350ms ease-out, opacity 350ms ease-out",
    }}
  >
    <line x1="8" y1="16" x2="40" y2="16" stroke="currentColor" strokeWidth="0.75" />
    <line x1="8" y1="24" x2="40" y2="24" stroke="currentColor" strokeWidth="0.75" />
    <line x1="8" y1="32" x2="40" y2="32" stroke="currentColor" strokeWidth="0.75" />
    <line x1="14" y1="10" x2="14" y2="38" stroke="currentColor" strokeWidth="0.75" />
    <line x1="26" y1="10" x2="26" y2="38" stroke="currentColor" strokeWidth="0.75" />
    <circle cx="14" cy="24" r="2" fill="currentColor" />
    <circle cx="26" cy="16" r="2" fill="currentColor" />
    <circle cx="26" cy="32" r="2" fill="currentColor" />
  </svg>
);

interface ServicePanelProps {
  symbol: (props: { isHovered: boolean }) => React.ReactNode;
  titleKey: string;
  subtitleKey: string;
  descriptionKey: string;
  index: number;
  t: (key: string) => string;
}

const ServicePanel = ({ symbol: Symbol, titleKey, subtitleKey, descriptionKey, index, t }: ServicePanelProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative p-8 lg:p-10 h-full flex flex-col cursor-default"
      style={{
        // BASE: Pure white, no tint
        // HOVER: Very subtle champagne overlay (4% opacity)
        backgroundColor: isHovered ? ACCENT_HOVER_BG : "#FFFFFF",
        // Border: subtle hairline, slightly warmer on hover
        border: isHovered 
          ? "1px solid rgba(196, 168, 108, 0.18)" 
          : "1px solid rgba(0, 0, 0, 0.06)",
        transition: "background-color 350ms ease-out, border-color 350ms ease-out",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Symbol */}
      <div className="h-12 mb-7 flex items-center">
        <Symbol isHovered={isHovered} />
      </div>

      {/* Title - strongest visual anchor */}
      <h3 
        className="font-display text-xl lg:text-2xl tracking-wide mb-2"
        style={{ 
          color: "#2C2825",
          letterSpacing: "0.02em",
        }}
      >
        {t(titleKey)}
      </h3>

      {/* Animated underline - ONLY visible on hover */}
      <div className="relative h-[1px] mb-4 mt-1 overflow-hidden">
        {/* Accent line: appears and animates from left on hover */}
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

      {/* Subtitle - lighter, refined */}
      <p 
        className="font-body text-xs uppercase tracking-[0.14em] mb-5"
        style={{ color: "#9A948E" }}
      >
        {t(subtitleKey)}
      </p>

      {/* Description - calm, readable, secondary */}
      <p 
        className="font-body text-base leading-relaxed flex-grow"
        style={{ 
          color: "#6B665F",
          lineHeight: 1.7,
        }}
      >
        {t(descriptionKey)}
      </p>
    </motion.div>
  );
};

// Service keys for translation
const services = [
  {
    symbol: ResidentialSymbol,
    titleKey: "service1_title",
    subtitleKey: "service1_subtitle",
    descriptionKey: "service1_description",
  },
  {
    symbol: InvestmentSymbol,
    titleKey: "service2_title",
    subtitleKey: "service2_subtitle",
    descriptionKey: "service2_description",
  },
  {
    symbol: RealEstateSymbol,
    titleKey: "service3_title",
    subtitleKey: "service3_subtitle",
    descriptionKey: "service3_description",
  },
  {
    symbol: ProjectSymbol,
    titleKey: "service4_title",
    subtitleKey: "service4_subtitle",
    descriptionKey: "service4_description",
  },
];

// Czech translations (base)
const czDict: Record<string, string> = {
  section_title: "Služby",
  service1_title: "Rezidenční výstavba",
  service1_subtitle: "Návrh a realizace projektů",
  service1_description: "Kompletní zajištění rezidenčních projektů od konceptu po realizaci s důrazem na architekturu, funkčnost a dlouhodobou hodnotu.",
  service2_title: "Investiční poradenství",
  service2_subtitle: "Strategie a návratnost",
  service2_description: "Analýza investičních příležitostí, práce s rizikem a návrhem struktury projektů s ohledem na dlouhodobý výnos.",
  service3_title: "Realitní služby",
  service3_subtitle: "Prodej a akvizice",
  service3_description: "Podpora při nákupu, prodeji a ocenění nemovitostí včetně nastavení strategie a procesu.",
  service4_title: "Projektové řízení",
  service4_subtitle: "Koordinace a dohled",
  service4_description: "Řízení projektu napříč profesemi, kontrola harmonogramu, kvality a návazností.",
};

export const ServicesSection = () => {
  const t = useT("services", czDict);

  return (
    <section 
      id="sluzby" 
      className="section-padding"
      style={{ 
        // Pure white background - no permanent tint
        backgroundColor: "#FFFFFF",
      }}
    >
      <div className="container-luxury">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 lg:mb-20"
        >
          <div className="flex items-center gap-4 mb-3">
            <div 
              className="w-10 lg:w-12 h-[1px]" 
              style={{ backgroundColor: ACCENT_COLOR, opacity: 0.4 }}
            />
          </div>
          <h2 
            className="font-display text-3xl md:text-4xl lg:text-5xl tracking-wide"
            style={{ color: "#2C2825" }}
          >
            {t("section_title")}
          </h2>
        </motion.div>

        {/* 2x2 Grid - minimal gap, white on white */}
        <div 
          className="grid grid-cols-1 md:grid-cols-2 gap-[1px]" 
          style={{ backgroundColor: "rgba(0, 0, 0, 0.04)" }}
        >
          {services.map((service, index) => (
            <ServicePanel key={service.titleKey} {...service} index={index} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
};
