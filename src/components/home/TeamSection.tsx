import { useState } from "react";
import { motion } from "framer-motion";
import { useT } from "@/i18n/useT";

import michalPoliak from "@/assets/team/michal-poliak.png";
import janSustacek from "@/assets/team/jan-sustacek.png";
import vaclavTomek from "@/assets/team/vaclav-tomek.png";
import josefSmolar from "@/assets/team/josef-smolar.png";
import monikaStankova from "@/assets/team/monika-stankova.png";
import ondrejBelsky from "@/assets/team/ondrej-belsky.png";

/**
 * TEAM SECTION — Editorial Portrait Series
 * 
 * Design principles:
 * 1. Same perceived distance (uniform head size via scale)
 * 2. Eyes aligned on single horizontal line
 * 3. Equal headroom from top edge
 * 4. Centered positioning within each panel
 * 5. Unified orientation (mirrored: Tomek, Staňková)
 * 6. Global color grading applied as overlay
 * 7. Full translation support for all languages
 */

// Czech translations (base)
const czDict: Record<string, string> = {
  section_title: "Náš tým",
  section_subtitle: "Profesionálové s letitými zkušenostmi v oblasti realitního developmentu",
  // Team member roles
  role_director: "Ředitel",
  role_sales_director: "Obchodní ředitel",
  role_financial_director: "Finanční ředitel",
  role_construction_manager: "Vedoucí staveb",
  role_project_manager: "Projektová manažerka",
  role_marketing_specialist: "Marketingový specialista",
};

interface TeamMember {
  name: string;
  roleKey: string;
  image: string;
  mirror: boolean;      // Flip horizontally to match face direction
  objectPosition: string; // "X% Y%" — X=horizontal centering, Y=vertical (lower = show more top)
  scale: number;        // Normalize head size (1.0 = base)
}

/**
 * EDITORIAL PORTRAIT CALIBRATION
 * ================================
 * Reference: Ondřej Bělský (natural pose, neutral skin, good framing)
 * 
 * RULES:
 * 1. All faces oriented same direction as Ondřej (facing slightly left in frame)
 * 2. Eyes aligned at ~30% from top of panel
 * 3. Equal head size via scale adjustment
 * 4. Centered horizontally in panel
 * 
 * CALIBRATION NOTES:
 * - Y position: 15-20% = eyes at ~30% from top
 * - Scale < 1.0 = zoom out (for portraits shot closer)
 * - Mirror = true if original face points opposite to Ondřej
 */
const teamMembers: TeamMember[] = [
  { 
    name: "Michal Poliak", 
    roleKey: "role_director", 
    image: michalPoliak, 
    mirror: false,
    objectPosition: "42% 16%",
    scale: 1.0,
  },
  { 
    name: "Jan Šustáček", 
    roleKey: "role_sales_director", 
    image: janSustacek, 
    mirror: false,
    objectPosition: "42% 14%",
    scale: 1.0,
  },
  { 
    name: "Ing. Václav Tomek", 
    roleKey: "role_financial_director", 
    image: vaclavTomek, 
    mirror: true,
    objectPosition: "46% 12%",
    scale: 1.0,
  },
  { 
    name: "Josef Smolař", 
    roleKey: "role_construction_manager", 
    image: josefSmolar, 
    mirror: false,
    objectPosition: "46% 12%",
    scale: 1.06,
  },
  { 
    name: "Monika Staňková", 
    roleKey: "role_project_manager", 
    image: monikaStankova, 
    mirror: true,
    objectPosition: "50% 16%",
    scale: 1.02,
  },
  { 
    name: "Ondřej Bělský", 
    roleKey: "role_marketing_specialist", 
    image: ondrejBelsky, 
    mirror: false,
    objectPosition: "50% 15%",
    scale: 1.08,
  },
];

interface TeamPanelProps {
  member: TeamMember;
  isExpanded: boolean;
  hasExpandedSibling: boolean;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
  onToggle: () => void;
  t: (key: string) => string;
}

const TeamPanel = ({ 
  member, 
  isExpanded, 
  hasExpandedSibling,
  isHovered,
  onHover, 
  onLeave, 
  onToggle,
  t,
}: TeamPanelProps) => {
  const getFlexBasis = () => {
    if (isExpanded) return "38%";
    if (hasExpandedSibling) return "12.4%";
    return "16.666%";
  };

  return (
    <button
      onClick={onToggle}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onFocus={onHover}
      onBlur={onLeave}
      className="relative overflow-hidden cursor-pointer focus:outline-none h-full transition-[flex-basis,flex-grow] duration-300 ease-out"
      style={{
        flexBasis: getFlexBasis(),
        flexGrow: isExpanded ? 2 : hasExpandedSibling ? 0.5 : 1,
        flexShrink: isExpanded ? 0 : 1,
      }}
      aria-expanded={isExpanded}
    >
      {/* Photo container with mirror transform */}
      <div 
        className="absolute inset-0 transition-[filter] duration-500 ease-out"
        style={{
          transform: member.mirror ? "scaleX(-1)" : undefined,
          filter: isExpanded || isHovered ? "grayscale(0)" : "grayscale(1)",
        }}
      >
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover"
          style={{ 
            objectPosition: member.objectPosition,
            transform: `scale(${member.scale})`,
            transformOrigin: "center center",
          }}
        />
      </div>

      {/* Gradient overlay for text readability */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "linear-gradient(to top, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.15) 35%, transparent 55%)",
        }}
      />

      {/* Subtle panel divider */}
      <div className="absolute inset-y-0 right-0 w-px bg-white/10" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-6 lg:p-8">
        <h3 
          className={`font-display text-white tracking-wide leading-tight transition-all duration-300 ${
            isExpanded ? "text-xl md:text-2xl" : "text-base md:text-lg"
          }`}
        >
          {member.name}
        </h3>
        <p 
          className={`font-body text-white/80 uppercase mt-1 transition-all duration-300 ${
            isExpanded ? "text-xs tracking-[0.16em]" : "text-[10px] tracking-[0.12em]"
          }`}
        >
          {t(member.roleKey)}
        </p>
      </div>
    </button>
  );
};

// Mobile Panel
const TeamPanelMobile = ({ 
  member, 
  isExpanded, 
  onToggle,
  index,
  t,
}: {
  member: TeamMember;
  isExpanded: boolean;
  onToggle: () => void;
  index: number;
  t: (key: string) => string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay: index * 0.06 }}
  >
    <button
      onClick={onToggle}
      className={`w-full relative overflow-hidden cursor-pointer focus:outline-none transition-[height] duration-300 ease-out ${
        isExpanded ? "h-[360px]" : "h-[110px]"
      }`}
      aria-expanded={isExpanded}
    >
      {/* Photo container with mirror transform */}
      <div 
        className="absolute inset-0"
        style={{
          transform: member.mirror ? "scaleX(-1)" : undefined,
        }}
      >
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover"
          style={{ 
            objectPosition: member.objectPosition,
            transform: `scale(${member.scale})`,
            transformOrigin: "center center",
          }}
        />
      </div>

      {/* Gradient overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isExpanded 
            ? "linear-gradient(to top, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.1) 40%, transparent 70%)"
            : "linear-gradient(to right, rgba(0,0,0,0.4) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="absolute inset-0 flex items-end p-5">
        <div>
          <h3 className={`font-display text-white tracking-wide leading-tight ${
            isExpanded ? "text-2xl" : "text-lg"
          }`}>
            {member.name}
          </h3>
          <p className="font-body text-white/80 uppercase text-xs tracking-[0.14em] mt-1">
            {t(member.roleKey)}
          </p>
        </div>
      </div>

      {/* Toggle indicator */}
      <div className={`absolute top-5 right-5 w-5 h-5 flex items-center justify-center text-white/50 transition-transform duration-300 ${
        isExpanded ? "rotate-45" : "rotate-0"
      }`}>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5">
          <line x1="5" y1="0" x2="5" y2="10" />
          <line x1="0" y1="5" x2="10" y2="5" />
        </svg>
      </div>
    </button>
  </motion.div>
);

/**
 * GLOBAL COLOR GRADING
 * ====================
 * Applied to entire portrait strip for unified look:
 * - Neutral to slightly warm skin tones
 * - Reduced saturation (removes orange/red casts)
 * - Balanced contrast
 * - Consistent exposure
 * 
 * Reference: Natural, editorial, one-photoshoot feel
 */
const GLOBAL_COLOR_FILTER = "saturate(0.92) contrast(1.02) brightness(0.98) sepia(0.02) hue-rotate(-2deg)";

const ColorGradingOverlay = () => (
  <div 
    className="absolute inset-0 pointer-events-none z-10"
    style={{
      // Subtle warm neutral overlay to unify skin tones
      background: "linear-gradient(180deg, rgba(200, 180, 160, 0.03) 0%, rgba(180, 160, 140, 0.05) 100%)",
      mixBlendMode: "color",
    }}
  />
);

export const TeamSection = () => {
  const t = useT("team", czDict);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [mobileExpandedIndex, setMobileExpandedIndex] = useState<number | null>(null);

  return (
    <section className="bg-cream">
      {/* Section Header */}
      <div className="section-padding pb-8 md:pb-12">
        <div className="container-luxury">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-charcoal mb-6">{t("section_title")}</h2>
            <p className="text-stone font-body text-lg max-w-2xl mx-auto leading-relaxed">
              {t("section_subtitle")}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Desktop: Horizontal Panel Strip with Global Color Grading */}
      <div className="hidden md:block">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="relative flex h-[520px] lg:h-[580px] xl:h-[620px]"
          style={{
            filter: GLOBAL_COLOR_FILTER,
          }}
        >
          {teamMembers.map((member, index) => (
            <TeamPanel
              key={member.name}
              member={member}
              isExpanded={expandedIndex === index}
              hasExpandedSibling={expandedIndex !== null && expandedIndex !== index}
              isHovered={expandedIndex === index}
              onHover={() => setExpandedIndex(index)}
              onLeave={() => setExpandedIndex(null)}
              onToggle={() => setExpandedIndex(expandedIndex === index ? null : index)}
              t={t}
            />
          ))}
          <ColorGradingOverlay />
        </motion.div>
      </div>

      {/* Mobile: Stacked Panels with Global Color Grading */}
      <div 
        className="md:hidden px-4 pb-12"
        style={{
          filter: GLOBAL_COLOR_FILTER,
        }}
      >
        <div className="flex flex-col gap-2 relative">
          {teamMembers.map((member, index) => (
            <TeamPanelMobile
              key={member.name}
              member={member}
              index={index}
              isExpanded={mobileExpandedIndex === index}
              onToggle={() => setMobileExpandedIndex(mobileExpandedIndex === index ? null : index)}
              t={t}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
