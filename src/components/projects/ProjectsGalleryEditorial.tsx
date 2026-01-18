import { useRef, useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { useLang } from "@/i18n/LanguageContext";

// Image imports
import zlateNavrsiImg from "@/assets/projects/zlate-navrsi-1.png";
import merunkovaImg from "@/assets/projects/merunkova-1.png";
import panskaVodaImg from "@/assets/projects/panska-voda-1.png";
import postornaImg from "@/assets/projects/postorna-main.png";

/**
 * ZFP ESTATE — Projects Gallery
 * 
 * High-end architectural gallery with quiet luxury aesthetic
 * Glass UI elements, focus mode, mineral palette
 */

interface ProjectData {
  id: string;
  slug: string;
  meta: string;
  title: string;
  claim: string;
  description: string;
  image: string;
  focalPoint: string;
  imageLeft: boolean;
  type: "residential" | "investment" | "both" | "upcoming";
  status: "completed" | "for-sale" | "in-preparation" | "upcoming";
}

const projects: ProjectData[] = [
  {
    id: "1",
    slug: "pod-zlatym-navrsim",
    meta: "INVESTIČNÍ · PROBÍHÁ PRODEJ POSLEDNÍCH BYTŮ",
    title: "Pod Zlatým návrším",
    claim: "Horské apartmány, Špindlerův Mlýn",
    description: "Horské apartmány navržené s respektem k místu, klimatu a rytmu krajiny. Projekt spojuje investiční potenciál s autentickým alpským charakterem.",
    image: zlateNavrsiImg,
    focalPoint: "50% 45%",
    imageLeft: true,
    type: "investment",
    status: "completed"
  },
  {
    id: "2",
    slug: "rezidence-merunkova",
    meta: "REZIDENČNÍ · PROBÍHÁ PRODEJ",
    title: "Rezidence Meruňková",
    claim: "Byty, Hradec Králové",
    description: "Moderní rezidenční bydlení zaměřené na světlo, proporce a dlouhodobou hodnotu. Architektura bez gest, navržená tak, aby stárla s důstojností.",
    image: merunkovaImg,
    focalPoint: "50% 40%",
    imageLeft: false,
    type: "residential",
    status: "for-sale"
  },
  {
    id: "3",
    slug: "panska-voda",
    meta: "REZIDENČNÍ / INVESTIČNÍ · PŘIPRAVUJE SE",
    title: "Panská Voda",
    claim: "Rekreační resort, Číměř, Jižní Čechy",
    description: "Připravovaný projekt, kde architektura ustupuje do pozadí a příroda se stává hlavním prvkem bydlení.",
    image: panskaVodaImg,
    focalPoint: "50% 50%",
    imageLeft: true,
    type: "both",
    status: "in-preparation"
  },
  {
    id: "4",
    slug: "postorna",
    meta: "PŘIPRAVUJE SE",
    title: "Poštorná",
    claim: "Rezidenční projekt, Břeclav",
    description: "Připravovaný rezidenční projekt navazující na charakter regionu a jeho přirozený rytmus.",
    image: postornaImg,
    focalPoint: "50% 35%",
    imageLeft: false,
    type: "upcoming",
    status: "upcoming"
  }
];

// Filter options
type FilterValue = "all" | "residential" | "investment" | "upcoming" | "completed";

const filterOptions: { value: FilterValue; label: string }[] = [
  { value: "all", label: "Vše" },
  { value: "residential", label: "Rezidenční" },
  { value: "investment", label: "Investiční" },
  { value: "upcoming", label: "Připravované" },
  { value: "completed", label: "Dokončené" },
];

// ═══════════════════════════════════════════════════════════════════════════
// GLASS SEGMENTED CONTROL - Wider pill with measured indicator
// ═══════════════════════════════════════════════════════════════════════════

const GlassSegmentedControl = ({ 
  value, 
  onChange 
}: { 
  value: FilterValue; 
  onChange: (v: FilterValue) => void; 
}) => {
  const gridRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicatorStyle, setIndicatorStyle] = useState({ x: 0, width: 0 });
  const [isReady, setIsReady] = useState(false);

  const updateIndicator = useCallback(() => {
    const activeIndex = filterOptions.findIndex(opt => opt.value === value);
    const activeButton = buttonRefs.current[activeIndex];
    const grid = gridRef.current;
    
    if (activeButton && grid) {
      // Use requestAnimationFrame to ensure layout is ready
      requestAnimationFrame(() => {
        const gridRect = grid.getBoundingClientRect();
        const buttonRect = activeButton.getBoundingClientRect();
        
        setIndicatorStyle({
          x: buttonRect.left - gridRect.left,
          width: buttonRect.width,
        });
        setIsReady(true);
      });
    }
  }, [value]);

  // Update on value change and initial mount
  useEffect(() => {
    updateIndicator();
  }, [updateIndicator]);

  // Update on resize
  useEffect(() => {
    const handleResize = () => {
      requestAnimationFrame(updateIndicator);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [updateIndicator]);

  return (
    <div 
      className="w-full sticky top-24 z-20"
      style={{ marginTop: "64px", marginBottom: "48px" }}
    >
      <div 
        className="relative w-full flex justify-center items-center"
        style={{
          height: "56px",
          padding: "0 24px",
          background: "rgba(255, 255, 255, 0.26)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: "1px solid rgba(255, 255, 255, 0.28)",
          borderRadius: "999px",
          boxShadow: "0 10px 34px rgba(0, 0, 0, 0.06)",
        }}
      >
        {/* Inner grid container for filter items - this is the positioning reference */}
        <div 
          ref={gridRef}
          className="relative grid max-w-[900px] w-full"
          style={{
            gridTemplateColumns: `repeat(${filterOptions.length}, 1fr)`,
            gap: "20px",
          }}
        >
          {/* Animated indicator - frosted glass capsule */}
          <motion.div
            className="absolute top-1/2 pointer-events-none"
            style={{
              height: "36px",
              borderRadius: "999px",
              background: "rgba(255, 255, 255, 0.38)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "1px solid rgba(255, 255, 255, 0.24)",
              opacity: isReady ? 1 : 0,
              translateY: "-50%",
            }}
            animate={{
              x: indicatorStyle.x,
              width: indicatorStyle.width,
            }}
            transition={{ 
              x: { duration: 0.42, ease: [0.25, 0.1, 0.25, 1] },
              width: { duration: 0.42, ease: [0.25, 0.1, 0.25, 1] },
            }}
          />
          
          {filterOptions.map((option, index) => {
            const isActive = value === option.value;
            return (
              <motion.button
                key={option.value}
                ref={(el) => { buttonRefs.current[index] = el; }}
                onClick={() => onChange(option.value)}
                className="relative z-10 text-center"
                style={{
                  height: "36px",
                  padding: "0 16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: isActive ? "#6F6A63" : "#B3ADA4",
                  borderRadius: "999px",
                  transition: "all 0.42s ease-out",
                }}
                whileHover={{
                  color: isActive ? "#6F6A63" : "#8C857C",
                  background: isActive ? "transparent" : "rgba(255, 255, 255, 0.3)",
                }}
                transition={{ duration: 0.42, ease: "easeOut" }}
              >
                <span 
                  className="text-[12px] uppercase whitespace-nowrap"
                  style={{ 
                    fontFamily: "'Source Sans 3', sans-serif",
                    fontWeight: 400,
                    letterSpacing: "0.16em",
                  }}
                >
                  {option.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════
// GLASS PROJECT CARD - Translucent panel with focus mode support
// ═══════════════════════════════════════════════════════════════════════════

const ProjectCard = ({ 
  project, 
  index,
  isAnyHovered,
  isThisHovered,
  onHover,
  onLeave,
}: { 
  project: ProjectData; 
  index: number;
  isAnyHovered: boolean;
  isThisHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}) => {
  const { lang } = useLang();
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-8%" });

  // Focus mode: blur/dim non-hovered cards
  const focusStyle = isAnyHovered && !isThisHovered 
    ? { opacity: 0.55, filter: "blur(1px)" }
    : { opacity: 1, filter: "blur(0px)" };

  // Text block with refined typography
  const TextBlock = ({ align }: { align: "left" | "right" }) => (
    <div 
      className={`flex flex-col justify-center h-full px-8 lg:px-12 py-6 ${
        align === "right" ? "text-right items-end" : "text-left items-start"
      }`}
    >
      {/* META - subtle label */}
      <p 
        className="mb-3"
        style={{ 
          fontFamily: "'Source Sans 3', sans-serif",
          fontSize: "10px",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "hsl(0, 0%, 50%)",
          fontWeight: 400,
        }}
      >
        {project.meta}
      </p>
      
      {/* PROJECT NAME - elegant serif */}
      <h3 
        className="mb-2"
        style={{ 
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(1.5rem, 2.5vw, 1.9rem)",
          fontWeight: 400,
          letterSpacing: "0.02em",
          lineHeight: 1.15,
          color: "hsl(0, 0%, 12%)",
          textTransform: "none",
        }}
      >
        {project.title}
      </h3>
      
      {/* CLAIM - location */}
      <p 
        className="mb-4"
        style={{ 
          fontFamily: "'Source Sans 3', sans-serif",
          fontSize: "10px",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "hsl(0, 0%, 45%)",
          fontWeight: 400,
        }}
      >
        {project.claim}
      </p>
      
      {/* DESCRIPTION */}
      <p 
        className={`line-clamp-3 lg:line-clamp-4 mb-6 ${
          align === "right" ? "text-right" : ""
        }`}
        style={{ 
          fontFamily: "'Source Sans 3', sans-serif",
          fontSize: "13px",
          lineHeight: 1.75,
          color: "hsl(0, 0%, 35%)", 
          maxWidth: "380px",
          fontWeight: 400,
        }}
      >
        {project.description}
      </p>

      {/* CTA - glass pill button */}
      <motion.span 
        className="inline-flex items-center gap-2"
        style={{
          fontFamily: "'Source Sans 3', sans-serif",
          fontSize: "11px",
          letterSpacing: "0.08em",
          fontWeight: 500,
          color: "hsl(0, 0%, 18%)",
          padding: "10px 20px",
          borderRadius: "999px",
          background: "rgba(255, 255, 255, 0.4)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: "1px solid rgba(255, 255, 255, 0.5)",
          boxShadow: "0 2px 12px rgba(0, 0, 0, 0.04)",
        }}
        whileHover={{
          background: "rgba(255, 255, 255, 0.6)",
          boxShadow: "0 4px 16px rgba(0, 0, 0, 0.06)",
        }}
        transition={{ duration: 0.2 }}
      >
        Zobrazit projekt
        <span style={{ opacity: 0.5 }}>→</span>
      </motion.span>
    </div>
  );

  // Image with subtle zoom on hover
  const ImageBlock = () => (
    <div className="h-full overflow-hidden relative">
      <motion.img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover"
        style={{ objectPosition: project.focalPoint }}
        initial={{ scale: 1.02 }}
        animate={{ 
          scale: isThisHovered ? 1.04 : 1.02,
        }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      />
      {/* Subtle gradient overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: project.imageLeft 
            ? "linear-gradient(90deg, transparent 60%, rgba(255,255,255,0.1))"
            : "linear-gradient(270deg, transparent 60%, rgba(255,255,255,0.1))",
        }}
      />
    </div>
  );

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { 
        opacity: focusStyle.opacity, 
        y: 0,
        filter: focusStyle.filter,
      } : { opacity: 0 }}
      transition={{ 
        duration: 0.6, 
        ease: [0.16, 1, 0.3, 1], 
        delay: index * 0.08,
        filter: { duration: 0.3 },
        opacity: { duration: 0.3 },
      }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <Link
        to={`/${lang}/projekty/${project.slug}`}
        className="block overflow-hidden relative group"
        style={{
          borderRadius: "24px",
          background: "rgba(255, 255, 255, 0.5)",
          backdropFilter: "blur(24px) saturate(1.2)",
          WebkitBackdropFilter: "blur(24px) saturate(1.2)",
          border: "1px solid rgba(255, 255, 255, 0.55)",
          boxShadow: isThisHovered 
            ? "0 24px 64px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.7)"
            : "0 12px 40px rgba(0, 0, 0, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.6)",
          transition: "box-shadow 0.35s ease, transform 0.35s ease",
          transform: isThisHovered ? "translateY(-3px)" : "translateY(0)",
        }}
      >
        {/* Inner glass highlight */}
        <div 
          className="absolute inset-0 pointer-events-none rounded-[24px]"
          style={{
            background: "linear-gradient(180deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.1) 50%, transparent 100%)",
            mixBlendMode: "overlay",
          }}
        />

        {/* Luxury metallic shine line - positioned at seam between image and text */}
        <div 
          className="absolute top-0 bottom-0 pointer-events-none z-20 hidden md:block"
          style={{
            left: project.imageLeft ? "42%" : "auto",
            right: project.imageLeft ? "auto" : "42%",
            width: "36px",
            marginLeft: project.imageLeft ? "-18px" : "0",
            marginRight: project.imageLeft ? "0" : "-18px",
            overflow: "hidden",
          }}
        >
          {/* Outer soft halo glow - wide diffused layer */}
          <motion.div
            className="absolute w-full"
            style={{
              height: "180%",
              background: `linear-gradient(
                180deg,
                transparent 0%,
                transparent 10%,
                rgba(255, 250, 245, 0.06) 20%,
                rgba(212, 200, 185, 0.15) 30%,
                rgba(255, 255, 255, 0.25) 40%,
                rgba(248, 244, 238, 0.35) 48%,
                rgba(255, 255, 255, 0.35) 52%,
                rgba(248, 244, 238, 0.25) 60%,
                rgba(212, 200, 185, 0.15) 70%,
                rgba(255, 250, 245, 0.06) 80%,
                transparent 90%,
                transparent 100%
              )`,
              filter: "blur(10px)",
            }}
            initial={{ y: "-180%", opacity: 0 }}
            animate={{ 
              y: isThisHovered ? "100%" : "-180%",
              opacity: isThisHovered ? [0, 0.5, 0.9, 1, 0.9, 0.5, 0] : 0,
            }}
            transition={{ 
              y: {
                duration: 2.4,
                ease: [0.22, 1, 0.36, 1],
                delay: isThisHovered ? 0.05 : 0,
              },
              opacity: {
                duration: 2.4,
                times: [0, 0.15, 0.35, 0.5, 0.65, 0.85, 1],
                delay: isThisHovered ? 0.05 : 0,
              }
            }}
          />
          {/* Middle shimmer layer - soft glow */}
          <motion.div
            className="absolute left-1/2 -translate-x-1/2"
            style={{
              width: "12px",
              height: "180%",
              background: `linear-gradient(
                180deg,
                transparent 0%,
                transparent 15%,
                rgba(255, 250, 245, 0.2) 25%,
                rgba(230, 220, 210, 0.45) 35%,
                rgba(255, 255, 255, 0.7) 45%,
                rgba(255, 252, 248, 0.85) 50%,
                rgba(255, 255, 255, 0.7) 55%,
                rgba(230, 220, 210, 0.45) 65%,
                rgba(255, 250, 245, 0.2) 75%,
                transparent 85%,
                transparent 100%
              )`,
              filter: "blur(4px)",
            }}
            initial={{ y: "-180%", opacity: 0 }}
            animate={{ 
              y: isThisHovered ? "100%" : "-180%",
              opacity: isThisHovered ? [0, 0.6, 1, 1, 1, 0.6, 0] : 0,
            }}
            transition={{ 
              y: {
                duration: 2.4,
                ease: [0.22, 1, 0.36, 1],
                delay: isThisHovered ? 0.08 : 0,
              },
              opacity: {
                duration: 2.4,
                times: [0, 0.2, 0.4, 0.5, 0.6, 0.8, 1],
                delay: isThisHovered ? 0.08 : 0,
              }
            }}
          />
          {/* Core bright shimmer line - intense center */}
          <motion.div
            className="absolute left-1/2 -translate-x-1/2"
            style={{
              width: "4px",
              height: "180%",
              background: `linear-gradient(
                180deg,
                transparent 0%,
                transparent 12%,
                rgba(255, 255, 255, 0.4) 22%,
                rgba(240, 235, 225, 0.7) 32%,
                rgba(255, 255, 255, 1) 42%,
                rgba(255, 253, 250, 1) 50%,
                rgba(255, 255, 255, 1) 58%,
                rgba(240, 235, 225, 0.7) 68%,
                rgba(255, 255, 255, 0.4) 78%,
                transparent 88%,
                transparent 100%
              )`,
              boxShadow: `
                0 0 6px rgba(255, 255, 255, 1),
                0 0 16px rgba(255, 252, 248, 0.8),
                0 0 32px rgba(230, 220, 210, 0.5),
                0 0 48px rgba(212, 200, 185, 0.3)
              `,
            }}
            initial={{ y: "-180%", opacity: 0 }}
            animate={{ 
              y: isThisHovered ? "100%" : "-180%",
              opacity: isThisHovered ? [0, 0.7, 1, 1, 1, 0.7, 0] : 0,
            }}
            transition={{ 
              y: {
                duration: 2.4,
                ease: [0.22, 1, 0.36, 1],
                delay: isThisHovered ? 0.1 : 0,
              },
              opacity: {
                duration: 2.4,
                times: [0, 0.2, 0.4, 0.5, 0.6, 0.8, 1],
                delay: isThisHovered ? 0.1 : 0,
              }
            }}
          />
        </div>

        {/* DESKTOP LAYOUT */}
        <div 
          className={`hidden md:grid items-stretch ${
            project.imageLeft 
              ? "grid-cols-[42%_1fr]" 
              : "grid-cols-[1fr_42%]"
          }`}
          style={{ height: "300px" }}
        >
          {project.imageLeft ? (
            <>
              <ImageBlock />
              <TextBlock align="left" />
            </>
          ) : (
            <>
              <TextBlock align="right" />
              <ImageBlock />
            </>
          )}
        </div>

        {/* MOBILE LAYOUT */}
        <div className="flex md:hidden items-stretch relative z-10" style={{ height: "190px" }}>
          {/* Mobile metallic shine line */}
          <div 
            className="absolute top-0 bottom-0 pointer-events-none z-20"
            style={{
              left: "38%",
              width: "28px",
              marginLeft: "-14px",
              overflow: "hidden",
            }}
          >
            {/* Outer soft halo glow */}
            <motion.div
              className="absolute w-full"
              style={{
                height: "180%",
                background: `linear-gradient(
                  180deg,
                  transparent 0%,
                  transparent 10%,
                  rgba(255, 250, 245, 0.05) 20%,
                  rgba(212, 200, 185, 0.12) 30%,
                  rgba(255, 255, 255, 0.22) 40%,
                  rgba(248, 244, 238, 0.3) 50%,
                  rgba(255, 255, 255, 0.22) 60%,
                  rgba(212, 200, 185, 0.12) 70%,
                  rgba(255, 250, 245, 0.05) 80%,
                  transparent 90%,
                  transparent 100%
                )`,
                filter: "blur(6px)",
              }}
              initial={{ y: "-180%", opacity: 0 }}
              animate={{ 
                y: isThisHovered ? "100%" : "-180%",
                opacity: isThisHovered ? [0, 0.5, 0.9, 1, 0.9, 0.5, 0] : 0,
              }}
              transition={{ 
                y: {
                  duration: 2.2,
                  ease: [0.22, 1, 0.36, 1],
                  delay: isThisHovered ? 0.05 : 0,
                },
                opacity: {
                  duration: 2.2,
                  times: [0, 0.15, 0.35, 0.5, 0.65, 0.85, 1],
                  delay: isThisHovered ? 0.05 : 0,
                }
              }}
            />
            {/* Middle shimmer layer */}
            <motion.div
              className="absolute left-1/2 -translate-x-1/2"
              style={{
                width: "8px",
                height: "180%",
                background: `linear-gradient(
                  180deg,
                  transparent 0%,
                  transparent 15%,
                  rgba(255, 250, 245, 0.18) 25%,
                  rgba(230, 220, 210, 0.4) 35%,
                  rgba(255, 255, 255, 0.65) 45%,
                  rgba(255, 252, 248, 0.8) 50%,
                  rgba(255, 255, 255, 0.65) 55%,
                  rgba(230, 220, 210, 0.4) 65%,
                  rgba(255, 250, 245, 0.18) 75%,
                  transparent 85%,
                  transparent 100%
                )`,
                filter: "blur(3px)",
              }}
              initial={{ y: "-180%", opacity: 0 }}
              animate={{ 
                y: isThisHovered ? "100%" : "-180%",
                opacity: isThisHovered ? [0, 0.6, 1, 1, 1, 0.6, 0] : 0,
              }}
              transition={{ 
                y: {
                  duration: 2.2,
                  ease: [0.22, 1, 0.36, 1],
                  delay: isThisHovered ? 0.08 : 0,
                },
                opacity: {
                  duration: 2.2,
                  times: [0, 0.2, 0.4, 0.5, 0.6, 0.8, 1],
                  delay: isThisHovered ? 0.08 : 0,
                }
              }}
            />
            {/* Core bright shimmer line */}
            <motion.div
              className="absolute left-1/2 -translate-x-1/2"
              style={{
                width: "3px",
                height: "180%",
                background: `linear-gradient(
                  180deg,
                  transparent 0%,
                  transparent 12%,
                  rgba(255, 255, 255, 0.35) 22%,
                  rgba(240, 235, 225, 0.65) 32%,
                  rgba(255, 255, 255, 1) 42%,
                  rgba(255, 253, 250, 1) 50%,
                  rgba(255, 255, 255, 1) 58%,
                  rgba(240, 235, 225, 0.65) 68%,
                  rgba(255, 255, 255, 0.35) 78%,
                  transparent 88%,
                  transparent 100%
                )`,
                boxShadow: `
                  0 0 5px rgba(255, 255, 255, 1),
                  0 0 12px rgba(255, 252, 248, 0.7),
                  0 0 24px rgba(230, 220, 210, 0.4)
                `,
              }}
              initial={{ y: "-180%", opacity: 0 }}
              animate={{ 
                y: isThisHovered ? "100%" : "-180%",
                opacity: isThisHovered ? [0, 0.7, 1, 1, 1, 0.7, 0] : 0,
              }}
              transition={{ 
                y: {
                  duration: 2.2,
                  ease: [0.22, 1, 0.36, 1],
                  delay: isThisHovered ? 0.1 : 0,
                },
                opacity: {
                  duration: 2.2,
                  times: [0, 0.2, 0.4, 0.5, 0.6, 0.8, 1],
                  delay: isThisHovered ? 0.1 : 0,
                }
              }}
            />
          </div>
          
          <div className="w-[38%] flex-shrink-0 overflow-hidden rounded-l-[24px]">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
              style={{ objectPosition: project.focalPoint }}
            />
          </div>

          <div className="flex-1 px-5 py-4 flex flex-col justify-center">
            <p 
              style={{ 
                fontFamily: "'Source Sans 3', sans-serif",
                fontSize: "8px",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "hsl(0, 0%, 50%)",
                marginBottom: "6px",
              }}
            >
              {project.meta}
            </p>
            
            <h3 
              style={{ 
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.1rem",
                fontWeight: 400,
                letterSpacing: "0.01em",
                lineHeight: 1.2,
                color: "hsl(0, 0%, 12%)",
                marginBottom: "4px",
                textTransform: "none",
              }}
            >
              {project.title}
            </h3>
            
            <p 
              style={{ 
                fontFamily: "'Source Sans 3', sans-serif",
                fontSize: "8px",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "hsl(0, 0%, 45%)",
                marginBottom: "8px",
              }}
            >
              {project.claim}
            </p>
            
            <p 
              className="line-clamp-2"
              style={{ 
                fontFamily: "'Source Sans 3', sans-serif",
                fontSize: "11px",
                lineHeight: 1.6,
                color: "hsl(0, 0%, 40%)",
                marginBottom: "12px",
              }}
            >
              {project.description}
            </p>
            
            <span 
              style={{ 
                fontFamily: "'Source Sans 3', sans-serif",
                fontSize: "9px",
                letterSpacing: "0.06em",
                fontWeight: 500,
                color: "hsl(0, 0%, 20%)",
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
                padding: "6px 12px",
                width: "fit-content",
                borderRadius: "999px",
                background: "rgba(255, 255, 255, 0.45)",
                border: "1px solid rgba(255, 255, 255, 0.5)",
              }}
            >
              Zobrazit projekt <span>→</span>
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════
// MAIN GALLERY COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

export const ProjectsGalleryEditorial = () => {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Filter projects
  const filteredProjects = projects.filter(project => {
    if (filter === "all") return true;
    if (filter === "residential") return project.type === "residential" || project.type === "both";
    if (filter === "investment") return project.type === "investment" || project.type === "both";
    if (filter === "upcoming") return project.status === "upcoming" || project.status === "in-preparation";
    if (filter === "completed") return project.status === "completed";
    return true;
  });

  return (
    <main 
      className="relative min-h-screen"
      style={{ 
        // Cool mineral gradient - soft light center, slightly darker edges
        background: `
          radial-gradient(ellipse 80% 60% at 50% 30%, hsl(210, 10%, 97%) 0%, transparent 70%),
          linear-gradient(180deg, 
            hsl(210, 8%, 96%) 0%, 
            hsl(210, 6%, 97%) 30%,
            hsl(210, 5%, 96%) 70%,
            hsl(210, 8%, 94%) 100%
          )
        `,
      }}
    >
      {/* Subtle grain texture */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
        }}
      />

      {/* Edge vignette */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 100% 100% at 50% 50%, transparent 50%, hsl(210, 8%, 92%) 100%),
            linear-gradient(90deg, hsl(210, 8%, 93%, 0.3) 0%, transparent 15%, transparent 85%, hsl(210, 8%, 93%, 0.3) 100%)
          `,
          opacity: 0.6,
        }}
      />

      {/* GLASS SEGMENTED FILTER - Full-width navigation strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 mb-10 lg:mb-14"
        style={{ marginTop: "80px" }}
      >
        <GlassSegmentedControl value={filter} onChange={setFilter} />
      </motion.div>

      <div className="container-luxury pb-24 relative z-10">

        {/* PROJECT CARDS */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col gap-5 lg:gap-6"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                index={index}
                isAnyHovered={hoveredId !== null}
                isThisHovered={hoveredId === project.id}
                onHover={() => setHoveredId(project.id)}
                onLeave={() => setHoveredId(null)}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p 
              style={{ 
                fontFamily: "'Source Sans 3', sans-serif",
                fontSize: "14px",
                letterSpacing: "0.04em",
                color: "hsl(0, 0%, 50%)",
              }}
            >
              V této kategorii nejsou žádné projekty.
            </p>
          </motion.div>
        )}
      </div>
    </main>
  );
};
