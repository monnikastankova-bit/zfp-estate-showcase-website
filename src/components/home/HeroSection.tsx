import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useLang } from "@/i18n/LanguageContext";
import { useT } from "@/i18n/useT";
import { ArrowRight } from "lucide-react";
import { useRef, useState, useEffect } from "react";

const cz = {
  projects: "Projekty",
  projectsMap: "Mapa projektů",
  space: "prostor",
  quality: "kvalita",
  vision: "vize",
};

export const HeroSection = () => {
  const { lang } = useLang();
  const t = useT("home-hero", cz);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Check if mobile (< 768px)
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <section className="relative h-[78vh] md:h-[95vh] flex items-end overflow-hidden">
      {/* Background - Static image on mobile, video on tablet/desktop */}
      {isMobile ? (
        /* Mobile: Static poster image */
        <div
          className="absolute inset-0 z-[1] w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: "url('/HomepageEstate-poster.jpg')",
            filter: "saturate(0.9) contrast(1.05) brightness(0.95)",
          }}
        />
      ) : (
        /* Tablet/Desktop: Video with poster fallback */
        <>
          {/* Background Poster (fallback while video loads) */}
          <div
            className="absolute inset-0 z-0 w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: "url('/HomepageEstate-poster.jpg')",
              filter: "saturate(0.9) contrast(1.05) brightness(0.95)",
            }}
          />

          {/* Background Video */}
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/HomepageEstate-poster.jpg"
            className="absolute inset-0 z-[1] w-full h-full object-cover"
            style={{
              filter: "saturate(0.9) contrast(1.05) brightness(0.95)",
            }}
            // iOS Safari: prevent fullscreen
            webkit-playsinline="true"
          >
            <source src="/HomePageEstate.mp4" type="video/mp4" />
          </video>
        </>
      )}

      {/* Dark overlay */}
      <div 
        className="absolute inset-0 z-[2]"
        style={{
          backgroundColor: "hsla(0, 0%, 0%, 0.15)",
        }}
      />

      {/* CTAs + Motto - positioned at bottom, left / center / right */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
        className="absolute z-[5] w-full px-6 md:px-12 lg:px-20
          bottom-[clamp(32px,6vh,60px)]
          flex justify-between items-center"
      >
        {/* Left CTA - PROJEKTY */}
        <Link
          to={`/${lang}/projekty`}
          className="group inline-flex items-center gap-2
            px-5 py-2.5 md:px-6 md:py-3
            text-[11px] md:text-xs tracking-[0.16em] uppercase
            transition-all duration-300"
          style={{ 
            color: "rgba(255, 255, 255, 0.9)",
            background: "rgba(235, 228, 220, 0.18)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            borderRadius: "4px",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(235, 228, 220, 0.28)";
            e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.25)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(235, 228, 220, 0.18)";
            e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.15)";
          }}
        >
          <span>{t("projects")}</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>

        {/* Center - Motto */}
        <p
          className="uppercase font-bold pointer-events-none select-none hidden md:block"
          style={{
            fontSize: "clamp(11px, 1.4vw, 15px)",
            letterSpacing: "0.32em",
            fontWeight: 600,
            color: "#FFFFFF",
            margin: 0,
          }}
        >
          {t("space")}
          <span style={{ opacity: 0.5, margin: "0 0.6em" }}>|</span>
          {t("quality")}
          <span style={{ opacity: 0.5, margin: "0 0.6em" }}>|</span>
          {t("vision")}
        </p>

        {/* Right CTA - MAPA PROJEKTŮ */}
        <Link
          to={`/${lang}/mapa`}
          className="group inline-flex items-center gap-2
            px-5 py-2.5 md:px-6 md:py-3
            text-[11px] md:text-xs tracking-[0.16em] uppercase
            transition-all duration-300"
          style={{ 
            color: "rgba(255, 255, 255, 0.9)",
            background: "rgba(235, 228, 220, 0.18)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            borderRadius: "4px",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(235, 228, 220, 0.28)";
            e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.25)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(235, 228, 220, 0.18)";
            e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.15)";
          }}
        >
          <span>{t("projectsMap")}</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 hidden md:block z-[5]"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-white/0 via-white/40 to-white/0"
        />
      </motion.div>
    </section>
  );
};
