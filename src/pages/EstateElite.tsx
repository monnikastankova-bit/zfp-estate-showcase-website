import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EliteVipRequestForm } from "@/components/forms/EliteVipRequestForm";
import { useT } from "@/i18n/useT";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * ESTATE ELITE — VIP Membership Program (Public Page)
 * For VIP members: first access to new offers, priority info before public release, exclusive benefits.
 */

const ACCENT_COLOR = "#C4A86C";
const ACCENT_HOVER_BG = "rgba(196, 168, 108, 0.04)";

// Thin-line SVG Icons (monoline style)
const EarlyAccessIcon = ({ isHovered }: { isHovered: boolean }) => (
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
    <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="0.75" />
    <line x1="24" y1="14" x2="24" y2="24" stroke="currentColor" strokeWidth="0.75" />
    <line x1="24" y1="24" x2="32" y2="28" stroke="currentColor" strokeWidth="0.75" />
    <circle cx="24" cy="24" r="2" fill="currentColor" />
  </svg>
);

const PriorityIcon = ({ isHovered }: { isHovered: boolean }) => (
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
    <polygon points="24,8 28,20 40,20 30,28 34,40 24,32 14,40 18,28 8,20 20,20" stroke="currentColor" strokeWidth="0.75" fill="none" />
  </svg>
);

const VipIcon = ({ isHovered }: { isHovered: boolean }) => (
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
    <rect x="10" y="12" width="28" height="24" stroke="currentColor" strokeWidth="0.75" />
    <rect x="14" y="16" width="20" height="16" stroke="currentColor" strokeWidth="0.75" />
    <line x1="18" y1="22" x2="30" y2="22" stroke="currentColor" strokeWidth="0.75" />
    <line x1="18" y1="26" x2="26" y2="26" stroke="currentColor" strokeWidth="0.75" />
  </svg>
);

const ConsultationIcon = ({ isHovered }: { isHovered: boolean }) => (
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
    <circle cx="24" cy="16" r="8" stroke="currentColor" strokeWidth="0.75" />
    <path d="M12 40 C12 32 18 28 24 28 C30 28 36 32 36 40" stroke="currentColor" strokeWidth="0.75" fill="none" />
  </svg>
);

const EventsIcon = ({ isHovered }: { isHovered: boolean }) => (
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
    <rect x="10" y="14" width="28" height="26" stroke="currentColor" strokeWidth="0.75" />
    <line x1="10" y1="22" x2="38" y2="22" stroke="currentColor" strokeWidth="0.75" />
    <line x1="18" y1="8" x2="18" y2="14" stroke="currentColor" strokeWidth="0.75" />
    <line x1="30" y1="8" x2="30" y2="14" stroke="currentColor" strokeWidth="0.75" />
    <circle cx="24" cy="30" r="4" stroke="currentColor" strokeWidth="0.75" />
  </svg>
);

const ReservationIcon = ({ isHovered }: { isHovered: boolean }) => (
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
    <path d="M16 24 L22 30 L32 18" stroke="currentColor" strokeWidth="0.75" fill="none" />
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
      className="relative p-8 lg:p-10 h-full flex flex-col cursor-default"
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
      <div className="h-12 mb-6 flex items-center">
        <Icon isHovered={isHovered} />
      </div>

      <h4 
        className="font-display text-lg lg:text-xl tracking-wide mb-2 normal-case"
        style={{ color: "#2C2825", letterSpacing: "0.02em" }}
      >
        {title}
      </h4>

      <div className="relative h-[1px] mb-4 overflow-hidden">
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
        className="font-body text-sm leading-relaxed flex-grow"
        style={{ color: "#6B665F", lineHeight: 1.7 }}
      >
        {description}
      </p>
    </motion.div>
  );
};

const cz = {
  hero: "Exkluzivní členství pro VIP klienty s přednostním přístupem k novým nemovitostem a investičním příležitostem dříve než veřejnost.",
  cta: "Žádat o VIP přístup",
  formTitle: "Žádost o VIP přístup",
  benefit1Title: "Přednostní přístup",
  benefit1Desc: "Informace o nových projektech a nabídkách dříve než veřejnost",
  benefit2Title: "Prioritní rezervace",
  benefit2Desc: "Možnost rezervovat prémiové nemovitosti před oficiálním uvedením",
  benefit3Title: "VIP podmínky",
  benefit3Desc: "Exkluzivní cenové podmínky a individuální přístup",
  benefit4Title: "Osobní konzultace",
  benefit4Desc: "Přímá komunikace s vedením společnosti a dedikovaný poradce",
  benefit5Title: "Uzavřené eventy",
  benefit5Desc: "Pozvánky na exkluzivní prezentace a prohlídky nových projektů",
  benefit6Title: "Garantované jednotky",
  benefit6Desc: "Přednostní právo na nejžádanější jednotky v nových projektech",
};

const EstateElite = () => {
  const t = useT("estate-elite", cz);
  const [showForm, setShowForm] = useState(false);
  
  const benefits = [
    { icon: EarlyAccessIcon, title: t("benefit1Title"), description: t("benefit1Desc") },
    { icon: ReservationIcon, title: t("benefit2Title"), description: t("benefit2Desc") },
    { icon: VipIcon, title: t("benefit3Title"), description: t("benefit3Desc") },
    { icon: ConsultationIcon, title: t("benefit4Title"), description: t("benefit4Desc") },
    { icon: EventsIcon, title: t("benefit5Title"), description: t("benefit5Desc") },
    { icon: PriorityIcon, title: t("benefit6Title"), description: t("benefit6Desc") },
  ];

  const handleCtaClick = () => {
    setShowForm(true);
    // Smooth scroll to form after a brief delay
    setTimeout(() => {
      document.getElementById("vip-form")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero - Compact */}
      <section className="pt-24 lg:pt-24 pb-0 lg:pb-0 bg-ivory">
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
              Estate Elite
            </h1>
            <p className="text-sm md:text-base text-foreground/75 font-body font-light leading-relaxed max-w-[940px] mx-auto">
              {t("hero")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits Grid - ultra compact spacing on desktop */}
      <section className="pt-4 pb-6 lg:pt-5 lg:pb-8">
        <div className="container-luxury">
          <div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px]" 
            style={{ backgroundColor: "rgba(0, 0, 0, 0.04)" }}
          >
            {benefits.map((benefit, index) => (
              <BenefitCard key={index} {...benefit} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-ivory">
        <div className="container-luxury">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <AnimatePresence mode="wait">
              {!showForm ? (
                <motion.div
                  key="cta-button"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <Button
                    onClick={handleCtaClick}
                    size="lg"
                    className="bg-accent hover:bg-accent/90 text-accent-foreground font-display tracking-wide px-10 py-6 text-base"
                  >
                    {t("cta")}
                    <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* VIP Request Form - Hidden until CTA clicked */}
      <AnimatePresence>
        {showForm && (
          <motion.section
            id="vip-form"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="py-16 lg:py-20 bg-ivory overflow-hidden"
          >
            <div className="container-luxury">
              <div className="max-w-xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="bg-white p-8 lg:p-10 border border-border/30"
                >
                  <h3 className="text-foreground text-xl font-display tracking-wide mb-6">{t("formTitle")}</h3>
                  <EliteVipRequestForm />
                </motion.div>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default EstateElite;
