import { useState, useEffect } from "react";
import { scrollToSection } from "@/lib/scrollUtils";
import { cn } from "@/lib/utils";

export interface SectionConfig {
  id: string;
  label: string;
}

interface SectionRailProps {
  sections: SectionConfig[];
  minSections?: number;
  className?: string;
}

/**
 * Section rail navigation - small dots on the right side
 * Only shows on desktop and when page has enough sections
 */
export const SectionRail = ({
  sections,
  minSections = 3,
  className,
}: SectionRailProps) => {
  const [activeSection, setActiveSection] = useState<string>("");
  const [isVisible, setIsVisible] = useState(false);

  const shouldRender = sections.length >= minSections;

  useEffect(() => {
    if (!shouldRender) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const observers: IntersectionObserver[] = [];

    // Create observers for each section
    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (!element) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(section.id);
          }
        },
        {
          rootMargin: "-30% 0px -60% 0px",
          threshold: 0,
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    // Show/hide based on scroll position
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      setIsVisible(scrollY > windowHeight * 0.3);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observers.forEach((obs) => obs.disconnect());
      window.removeEventListener("scroll", handleScroll);
    };
  }, [sections, shouldRender]);

  const handleClick = (id: string) => {
    scrollToSection(id, { highlight: true });
  };

  // Don't render if not enough sections
  if (!shouldRender) return null;

  return (
    <nav
      className={cn(
        "fixed right-4 lg:right-8 top-1/2 -translate-y-1/2 z-40",
        "hidden lg:flex flex-col items-center gap-3",
        "transition-opacity duration-300",
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none",
        className
      )}
      aria-label="Section navigation"
    >
      {sections.map((section) => {
        const isActive = activeSection === section.id;
        
        return (
          <button
            key={section.id}
            onClick={() => handleClick(section.id)}
            className="group relative flex items-center"
            aria-label={`Navigate to ${section.label}`}
            aria-current={isActive ? "true" : undefined}
          >
            {/* Tooltip */}
            <span
              className={cn(
                "absolute right-full mr-3 px-2 py-1",
                "text-xs font-body tracking-wide whitespace-nowrap",
                "bg-white/95 border border-border/50 shadow-sm",
                "opacity-0 translate-x-2 pointer-events-none",
                "transition-all duration-200",
                "group-hover:opacity-100 group-hover:translate-x-0"
              )}
            >
              {section.label}
            </span>

            {/* Dot */}
            <span
              className={cn(
                "w-2 h-2 rounded-full transition-all duration-300",
                isActive
                  ? "bg-champagne scale-125"
                  : "bg-border group-hover:bg-warm-gray group-hover:scale-110"
              )}
            />
          </button>
        );
      })}
    </nav>
  );
};
