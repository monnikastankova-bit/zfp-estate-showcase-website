/**
 * Premium scroll utility for ZFP Estate
 * Smooth scrolling with header offset and highlight animation
 */

export interface ScrollToSectionOptions {
  highlight?: boolean;
  highlightDuration?: number;
  offset?: number;
}

/**
 * Scroll to an element by ID with smooth behavior and optional highlight
 * Uses CSS scroll-margin-top for proper header offset
 */
export const scrollToSection = (
  id: string,
  options?: ScrollToSectionOptions
): void => {
  const { 
    highlight = true, 
    highlightDuration = 500,
  } = options || {};
  
  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  
  const element = document.getElementById(id);
  if (!element) {
    console.warn(`Element with id "${id}" not found`);
    return;
  }

  // Scroll to element - CSS scroll-margin-top handles offset
  element.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
    block: "start",
  });

  // Highlight effect after scroll completes
  if (highlight && !prefersReducedMotion) {
    const scrollDelay = prefersReducedMotion ? 0 : 400;
    
    setTimeout(() => {
      element.classList.add("scroll-highlight");
      
      setTimeout(() => {
        element.classList.remove("scroll-highlight");
      }, highlightDuration);
    }, scrollDelay);
  }
};

// Alias for backward compatibility
export const scrollToId = scrollToSection;

/**
 * Get current scroll progress (0-100)
 */
export const getScrollProgress = (): number => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  
  if (docHeight <= 0) return 0;
  
  return Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
};

/**
 * Scroll to form container (for multi-step forms)
 * Scrolls to the specified form container with proper header offset
 * @param targetId - The ID of the form container to scroll to (e.g., "cooperate-form" or "investment-form")
 * @param formRef - Optional fallback ref if targetId element not found
 */
export const scrollToFormTop = (
  targetId?: string,
  formRef?: React.RefObject<HTMLElement | HTMLDivElement | null>
): void => {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  
  // Find target element by ID or use fallback ref
  const formContainer = targetId ? document.getElementById(targetId) : null;
  const targetElement = formContainer || formRef?.current;
  
  if (!targetElement) return;
  
  // Get header height dynamically
  const header = document.querySelector("header");
  const headerHeight = header?.getBoundingClientRect().height || 80;
  const offset = headerHeight + 12;
  
  // Calculate scroll position
  const elementTop = targetElement.getBoundingClientRect().top + window.scrollY;
  const scrollTo = elementTop - offset;
  
  window.scrollTo({
    top: scrollTo,
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
};
