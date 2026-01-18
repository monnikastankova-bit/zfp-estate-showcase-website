import * as React from "react";
import { scrollToSection } from "@/lib/scrollUtils";
import { useT } from "@/i18n/useT";

const cz = {
  cooperationTitle: "Zahájit spolupráci",
  cooperationSubtitle: "Chcete s námi spolupracovat?",
  cooperationAria: "Přejít na formulář Zahájit spolupráci",
  investmentTitle: "Investiční příležitost",
  investmentSubtitle: "Máte pro nás zajímavý projekt?",
  investmentAria: "Přejít na formulář Investiční příležitost",
  fillForm: "Vyplnit formulář",
};

type Card = {
  titleKey: string;
  subtitleKey: string;
  targetId: string;
  ariaLabelKey: string;
  Icon: React.FC<{ className?: string }>;
  glow: "gold" | "silver";
};

const PartnershipIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 64 64"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* Two people shaking hands - partnership */}
    <circle cx="20" cy="18" r="6" className="icon-stroke" />
    <path d="M12 40v-6a8 8 0 0 1 8-8h0" className="icon-stroke" />
    <circle cx="44" cy="18" r="6" className="icon-stroke" />
    <path d="M52 40v-6a8 8 0 0 0-8-8h0" className="icon-stroke" />
    {/* Handshake in center */}
    <path d="M24 36l4-4 4 4 4-4 4 4" className="icon-stroke" />
    <path d="M20 40h24" className="icon-stroke" />
    <path d="M28 48h8" className="icon-stroke" />
    <path d="M32 40v8" className="icon-stroke" />
  </svg>
);

const OpportunityIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 64 64"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* Building / real estate with diamond - investment */}
    <rect x="14" y="24" width="20" height="28" rx="1" className="icon-stroke" />
    <rect x="18" y="30" width="5" height="6" className="icon-stroke" />
    <rect x="25" y="30" width="5" height="6" className="icon-stroke" />
    <rect x="18" y="40" width="5" height="6" className="icon-stroke" />
    <rect x="25" y="40" width="5" height="6" className="icon-stroke" />
    <path d="M22 52v-4h4v4" className="icon-stroke" />
    {/* Diamond / gem symbol */}
    <path d="M42 12l8 8-8 16-8-16 8-8z" className="icon-stroke" />
    <path d="M34 20h16" className="icon-stroke" />
    <path d="M42 20v16" className="icon-stroke" />
    {/* Arrow up */}
    <path d="M50 44v8m0-8l-3 3m3-3l3 3" className="icon-stroke" />
  </svg>
);

const GLOW_COLORS = {
  gold: "#b89b5e",
  silver: "#8a8a90",
};

const cards: Card[] = [
  {
    titleKey: "cooperationTitle",
    subtitleKey: "cooperationSubtitle",
    targetId: "cooperate-form",
    ariaLabelKey: "cooperationAria",
    Icon: PartnershipIcon,
    glow: "gold",
  },
  {
    titleKey: "investmentTitle",
    subtitleKey: "investmentSubtitle",
    targetId: "investment-heading",
    ariaLabelKey: "investmentAria",
    Icon: OpportunityIcon,
    glow: "silver",
  },
];

export function OriginEntryCards() {
  const t = useT("origin-entry-cards", cz);
  
  return (
    <section className="mt-12 mb-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {cards.map((c) => (
          <button
            key={c.targetId}
            type="button"
            aria-label={t(c.ariaLabelKey)}
            onClick={() => scrollToSection(c.targetId, { highlight: true })}
            className={[
              "group relative w-full text-left cursor-pointer",
              "rounded-xl",
              "px-6 py-6 md:px-8 md:py-7",
              "transition-all duration-300 ease-out",
              "hover:-translate-y-0.5 hover:shadow-lg",
              "focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2",
              c.glow === "gold" 
                ? "bg-[#f9f7f3] border border-[#e8e2d6] hover:border-[#c9b896] hover:bg-[#faf8f4]"
                : "bg-[#f7f7f8] border border-[#e4e4e6] hover:border-[#b8b8bc] hover:bg-[#f9f9fa]",
            ].join(" ")}
          >
            <div className="flex items-start gap-5">
              <div className="relative shrink-0">
                {/* Aura glow */}
                <div
                  className="icon-aura absolute inset-0 rounded-full opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                  style={{
                    background: `radial-gradient(circle, ${GLOW_COLORS[c.glow]}35 0%, transparent 70%)`,
                    transform: "scale(1.6)",
                  }}
                  aria-hidden="true"
                />
                {/* Icon */}
                <c.Icon
                  className={[
                    "relative z-10 h-16 w-16 md:h-20 md:w-20",
                    "transition-colors duration-300",
                    c.glow === "gold" 
                      ? "text-[#a08a5a] group-hover:text-[#b89b5e]" 
                      : "text-[#7a7a80] group-hover:text-[#8a8a90]",
                  ].join(" ")}
                />
              </div>
              <div className="min-w-0 flex-1 pt-1">
                <p className="text-xs md:text-sm text-zinc-500 mb-1 font-body">
                  {t(c.subtitleKey)}
                </p>
                <div className="inline-block">
                  <h3 className="text-lg md:text-xl font-display font-medium tracking-wide text-zinc-900">
                    {t(c.titleKey)}
                  </h3>
                  <div 
                    className="mt-2 h-[2px] w-0 transition-all duration-300 ease-out group-hover:w-full"
                    style={{ backgroundColor: GLOW_COLORS[c.glow] }}
                  />
                </div>
                <div className="mt-3 flex items-center gap-1.5 text-sm text-zinc-500 group-hover:text-zinc-700 transition-colors">
                  <span className="font-body">{t("fillForm")}</span>
                  <svg 
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </div>
            {/* SVG draw animation + aura pulse */}
            <style>{`
              .group .icon-stroke {
                stroke-dasharray: 200;
                stroke-dashoffset: 200;
                transition: stroke-dashoffset 600ms ease, stroke 300ms ease;
              }
              .group:hover .icon-stroke {
                stroke-dashoffset: 0;
              }
              .group:hover .icon-aura,
              .group:focus-visible .icon-aura {
                animation: glowPulse 2s ease-in-out infinite;
              }
              @keyframes glowPulse {
                0%, 100% { transform: scale(1.5); opacity: 0.6; }
                50% { transform: scale(1.7); opacity: 1; }
              }
            `}</style>
          </button>
        ))}
      </div>
    </section>
  );
}
