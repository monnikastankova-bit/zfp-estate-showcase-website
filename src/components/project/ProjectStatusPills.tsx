import { cn } from "@/lib/utils";

interface ProjectStatusPillsProps {
  statusPrimary: string;
  statusSecondary?: string | null;
  variant?: "light" | "dark" | "card";
  className?: string;
}

/**
 * Unified status pills component for project cards and detail pages.
 * Ensures consistent status display across all project views.
 */
export const ProjectStatusPills = ({
  statusPrimary,
  statusSecondary,
  variant = "card",
  className,
}: ProjectStatusPillsProps) => {
  const baseStyles = "px-3 py-1 text-xs font-body uppercase tracking-wider";

  const variantStyles = {
    // For map cards - subtle, elegant
    card: {
      primary: "bg-ivory text-charcoal border border-border/50",
      secondary: "bg-sand text-stone border border-border/50",
    },
    // For hero sections on light backgrounds
    light: {
      primary: "bg-white/90 text-stone",
      secondary: "bg-stone/90 text-white",
    },
    // For hero sections on dark backgrounds / images
    dark: {
      primary: "bg-white/90 text-stone",
      secondary: "bg-stone/90 text-white",
    },
  };

  const styles = variantStyles[variant];

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      <span className={cn(baseStyles, styles.primary)}>
        {statusPrimary}
      </span>
      {statusSecondary && (
        <span className={cn(baseStyles, styles.secondary)}>
          {statusSecondary}
        </span>
      )}
    </div>
  );
};
