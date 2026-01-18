import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useT } from "@/i18n/useT";

const cz = {
  up: "Nahoru",
  ariaLabel: "Zpět nahoru",
};

interface ScrollToTopButtonProps {
  showAfter?: number;
}

export const ScrollToTopButton = ({ showAfter = 400 }: ScrollToTopButtonProps) => {
  const t = useT("scroll-to-top", cz);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > showAfter);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [showAfter]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          onClick={scrollToTop}
          aria-label={t("ariaLabel")}
          className="
            fixed bottom-6 right-6 z-50
            flex items-center gap-2
            px-4 py-2.5 md:px-5 md:py-3
            text-[10px] md:text-[11px] tracking-[0.16em] uppercase
            cursor-pointer
            transition-all duration-300
            hover:-translate-y-0.5
            focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-zinc-400
          "
          style={{
            color: "rgba(60, 60, 60, 0.9)",
            background: "rgba(235, 228, 220, 0.55)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            border: "1px solid rgba(180, 170, 160, 0.25)",
            borderRadius: "4px",
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.06), 0 2px 8px rgba(0, 0, 0, 0.03)",
            fontFamily: "inherit",
            letterSpacing: "0.16em",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(235, 228, 220, 0.75)";
            e.currentTarget.style.borderColor = "rgba(180, 170, 160, 0.4)";
            e.currentTarget.style.boxShadow = "0 6px 24px rgba(0, 0, 0, 0.1), 0 3px 10px rgba(0, 0, 0, 0.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(235, 228, 220, 0.55)";
            e.currentTarget.style.borderColor = "rgba(180, 170, 160, 0.25)";
            e.currentTarget.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.06), 0 2px 8px rgba(0, 0, 0, 0.03)";
          }}
        >
          <ArrowUp 
            className="w-3.5 h-3.5 md:w-4 md:h-4" 
            strokeWidth={1.5}
          />
          <span className="hidden sm:inline">{t("up")}</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
};
