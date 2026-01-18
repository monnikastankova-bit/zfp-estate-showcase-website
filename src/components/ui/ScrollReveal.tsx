import { ReactNode } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  duration?: number;
  blur?: boolean;
}

/**
 * Editorial reveal animation component
 * Uses IntersectionObserver for performant scroll-triggered animations
 * Respects prefers-reduced-motion
 */
export const ScrollReveal = ({
  children,
  className,
  delay = 0,
  direction = "up",
  duration = 600,
  blur = true,
}: ScrollRevealProps) => {
  const { ref, isVisible } = useScrollReveal();

  const getTransform = () => {
    const distance = 20;
    switch (direction) {
      case "up":
        return `translateY(${distance}px)`;
      case "down":
        return `translateY(-${distance}px)`;
      case "left":
        return `translateX(${distance}px)`;
      case "right":
        return `translateX(-${distance}px)`;
      case "none":
        return "none";
      default:
        return `translateY(${distance}px)`;
    }
  };

  return (
    <div
      ref={ref}
      className={cn("reveal-animated", className)}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "none" : getTransform(),
        filter: blur ? (isVisible ? "blur(0)" : "blur(6px)") : undefined,
        transition: `opacity ${duration}ms ease-out, transform ${duration}ms ease-out, filter ${duration}ms ease-out`,
        transitionDelay: `${delay}ms`,
        willChange: "opacity, transform, filter",
      }}
    >
      {children}
    </div>
  );
};
