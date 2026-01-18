import { useEffect, useRef, useState, useCallback } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { useT } from "@/i18n/useT";
import { useLang } from "@/i18n/LanguageContext";
import { ProjectStatusPills } from "@/components/project/ProjectStatusPills";
import { ChevronRight, X } from "lucide-react";

const cz = {
  loading: "Mapa se načítá...",
  projectCount1: "projekt",
  projectCount234: "projekty",
  projectCount5plus: "projektů",
  showProject: "Zobrazit projekt",
  projectWeb: "Web projektu →",
  projectWebSoon: "Web projektu připravujeme",
  resetToCZ: "Celá ČR",
  resetToCZTitle: "Zobrazit celou Českou republiku",
  mapTitle: "Mapa projektů",
};

// Czech Republic default view
const CZECH_CENTER: [number, number] = [15.5, 49.8];
const CZECH_ZOOM = 6.8;
const CZECH_ZOOM_MOBILE = 6.2; // Slightly more zoomed out on mobile
const FOCUSED_ZOOM = 12;
const FOCUSED_ZOOM_MOBILE = 10;

// Czech Republic bounds for fitBounds: [[sw_lng, sw_lat], [ne_lng, ne_lat]]
const CZ_BOUNDS: [[number, number], [number, number]] = [
  [12.09, 48.55], // Southwest
  [18.87, 51.06]  // Northeast
];

// CartoDB Positron - light, minimal, elegant (no API key required)
const MAP_STYLE = "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json";

// Static map fallback placeholder
const MapFallback = () => (
  <div className="absolute inset-0 flex items-center justify-center bg-ivory">
    <div className="text-center p-8">
      <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-sand flex items-center justify-center">
        <svg className="w-5 h-5 text-stone-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </div>
      <p className="text-warm-gray text-sm font-body tracking-wide">Mapa se načítá...</p>
      <p className="text-warm-gray/60 text-xs mt-2 font-body">{projects.length} {projects.length === 1 ? 'projekt' : projects.length >= 2 && projects.length <= 4 ? 'projekty' : 'projektů'}</p>
    </div>
  </div>
);

// Inner map component that can fail
const MapInner = ({ 
  projectSlug, 
  selectedProject, 
  focusOnProject,
  mapInstanceRef,
  isMobile
}: {
  projectSlug: string | null;
  selectedProject: typeof projects[0] | null;
  focusOnProject: (p: typeof projects[0]) => void;
  mapInstanceRef: React.MutableRefObject<any>;
  isMobile: boolean;
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<any[]>([]);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapError, setMapError] = useState(false);
  // Track previous selection to only fly when newly selected (not on deselect)
  const prevSelectedIdRef = useRef<string | null>(null);

  // Realistic metallic colors with highlights - different metal finishes
  const auraColors = [
    { // Polished Gold - bright highlight with deep shadows
      inner: "rgba(255, 223, 100, 0.8)", mid: "rgba(218, 165, 32, 0.5)", outer: "rgba(184, 134, 11, 0.25)",
      pinGradient: "radial-gradient(ellipse 80% 50% at 30% 20%, #fffbe6 0%, #ffd700 20%, #f4c430 40%, #daa520 60%, #b8860b 80%, #8b6914 100%)",
      pinShadow: "0 3px 12px rgba(184, 134, 11, 0.6), inset 0 -2px 4px rgba(139, 105, 20, 0.4), inset 0 2px 4px rgba(255, 251, 230, 0.6)"
    },
    { // Polished Chrome/Silver - mirror-like reflection
      inner: "rgba(230, 232, 235, 0.85)", mid: "rgba(180, 185, 190, 0.55)", outer: "rgba(140, 145, 150, 0.25)",
      pinGradient: "radial-gradient(ellipse 70% 45% at 35% 25%, #ffffff 0%, #f0f2f5 15%, #d8dce0 35%, #b8bcc0 55%, #909498 75%, #a8acb0 100%)",
      pinShadow: "0 3px 12px rgba(100, 105, 110, 0.5), inset 0 -2px 4px rgba(80, 85, 90, 0.3), inset 0 2px 4px rgba(255, 255, 255, 0.8)"
    },
    { // Polished Bronze - warm metallic glow
      inner: "rgba(220, 150, 80, 0.8)", mid: "rgba(180, 115, 50, 0.5)", outer: "rgba(140, 85, 35, 0.25)",
      pinGradient: "radial-gradient(ellipse 75% 50% at 32% 22%, #f5d4a8 0%, #cd7f32 25%, #b87333 45%, #a66a2e 65%, #8c5a2d 85%, #6e4420 100%)",
      pinShadow: "0 3px 12px rgba(140, 90, 45, 0.6), inset 0 -2px 4px rgba(110, 68, 32, 0.4), inset 0 2px 4px rgba(245, 212, 168, 0.5)"
    },
    { // Rose Gold - soft pink metallic
      inner: "rgba(255, 200, 185, 0.8)", mid: "rgba(230, 165, 145, 0.5)", outer: "rgba(200, 130, 115, 0.25)",
      pinGradient: "radial-gradient(ellipse 75% 48% at 30% 20%, #fff0eb 0%, #f4c4b5 20%, #e8b4a6 40%, #d4a090 60%, #b7867d 80%, #9a6b5a 100%)",
      pinShadow: "0 3px 12px rgba(183, 134, 125, 0.55), inset 0 -2px 4px rgba(154, 107, 90, 0.35), inset 0 2px 4px rgba(255, 240, 235, 0.6)"
    },
    { // Polished Copper - warm reddish metal
      inner: "rgba(220, 140, 90, 0.8)", mid: "rgba(184, 115, 51, 0.5)", outer: "rgba(150, 90, 40, 0.25)",
      pinGradient: "radial-gradient(ellipse 72% 48% at 33% 23%, #f5c8a0 0%, #da8a67 22%, #b87333 42%, #a56a3a 62%, #8b5a2b 82%, #6d4423 100%)",
      pinShadow: "0 3px 12px rgba(139, 90, 43, 0.6), inset 0 -2px 4px rgba(109, 68, 35, 0.4), inset 0 2px 4px rgba(245, 200, 160, 0.5)"
    },
    { // Platinum - cool silvery white
      inner: "rgba(240, 242, 245, 0.85)", mid: "rgba(210, 215, 218, 0.55)", outer: "rgba(175, 180, 185, 0.25)",
      pinGradient: "radial-gradient(ellipse 70% 45% at 35% 22%, #ffffff 0%, #f5f6f8 12%, #e5e4e2 32%, #d0d0ce 52%, #b8b8b6 72%, #c5c5c3 100%)",
      pinShadow: "0 3px 12px rgba(160, 165, 170, 0.5), inset 0 -2px 4px rgba(130, 135, 140, 0.3), inset 0 2px 4px rgba(255, 255, 255, 0.85)"
    },
    { // Antique Brass - aged golden
      inner: "rgba(200, 180, 80, 0.8)", mid: "rgba(160, 145, 60, 0.5)", outer: "rgba(125, 112, 45, 0.25)",
      pinGradient: "radial-gradient(ellipse 73% 47% at 32% 22%, #e8dca0 0%, #c9b037 25%, #b5a642 45%, #9c8e36 65%, #7a6f2a 85%, #5c5320 100%)",
      pinShadow: "0 3px 12px rgba(122, 111, 42, 0.55), inset 0 -2px 4px rgba(92, 83, 32, 0.4), inset 0 2px 4px rgba(232, 220, 160, 0.5)"
    },
    { // Gunmetal - dark steel with blue tint
      inner: "rgba(120, 130, 145, 0.85)", mid: "rgba(85, 95, 105, 0.55)", outer: "rgba(60, 68, 78, 0.25)",
      pinGradient: "radial-gradient(ellipse 70% 45% at 35% 22%, #a8b0b8 0%, #788090 20%, #606870 40%, #4a5058 60%, #3a4048 80%, #505860 100%)",
      pinShadow: "0 3px 12px rgba(58, 64, 72, 0.6), inset 0 -2px 4px rgba(40, 45, 52, 0.5), inset 0 2px 4px rgba(168, 176, 184, 0.4)"
    },
  ];

  // Create elegant marker with subtle pulse animation
  const createMarkerElement = useCallback((project: typeof projects[0], isActive: boolean, projectIndex: number) => {
    // Outer container - larger on mobile for better touch targets
    const el = document.createElement("div");
    el.className = "zfp-marker-container";
    el.setAttribute("data-project-name", project.nazev);
    const containerSize = isMobile ? 72 : 56;
    el.style.cssText = `
      position: absolute;
      cursor: pointer;
      width: ${containerSize}px;
      height: ${containerSize}px;
      margin-left: -${containerSize / 2}px;
      margin-top: -${containerSize / 2}px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: visible;
    `;

    // Inner marker wrapper - larger on mobile
    const marker = document.createElement("div");
    marker.className = "zfp-marker";
    const markerSize = isMobile ? (isActive ? 20 : 18) : (isActive ? 16 : 14);
    marker.style.cssText = `
      position: relative;
      width: ${markerSize}px;
      height: ${markerSize}px;
    `;

    // Dot (the actual pin) - Realistic metallic with highlights
    const colorSet = auraColors[projectIndex % auraColors.length];
    const dot = document.createElement("span");
    dot.className = "zfp-marker__dot";
    dot.style.cssText = `
      position: absolute;
      inset: 0;
      border-radius: 999px;
      background: ${colorSet.pinGradient};
      border: 1.5px solid rgba(255, 255, 255, 0.7);
      box-shadow: ${colorSet.pinShadow};
      z-index: 2;
      transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease;
    `;

    // Pulse ring (animated aura) - softer on mobile
    const pulse = document.createElement("span");
    pulse.className = "zfp-marker__pulse";
    const animationDelay = Math.random() * 1.5;
    const pulseOpacity = isMobile ? 0.5 : 0.7;
    pulse.style.cssText = `
      content: "";
      position: absolute;
      inset: ${isMobile ? '-12px' : '-14px'};
      border-radius: 9999px;
      background: radial-gradient(
        circle,
        ${colorSet.inner} 0%,
        ${colorSet.mid} 40%,
        ${colorSet.outer} 70%,
        transparent 100%
      );
      filter: blur(${isMobile ? '6px' : '8px'});
      opacity: ${pulseOpacity};
      transform: scale(0.6);
      z-index: 0;
      animation: pinAuraPulse 2s ease-in-out infinite;
      animation-delay: ${animationDelay}s;
      pointer-events: none;
    `;

    // Tooltip - hide on mobile (we use bottom sheet instead)
    const tooltip = document.createElement("div");
    tooltip.className = "zfp-marker__tooltip";
    tooltip.textContent = project.nazev;
    tooltip.style.cssText = `
      position: absolute;
      bottom: 100%;
      left: 50%;
      transform: translateX(-50%);
      margin-bottom: 12px;
      padding: 6px 10px;
      background: hsl(0, 0%, 100%);
      color: hsl(30, 10%, 25%);
      font-family: 'Source Sans 3', sans-serif;
      font-size: 11px;
      font-weight: 500;
      letter-spacing: 0.02em;
      white-space: nowrap;
      border: 1px solid hsl(40, 10%, 88%);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.2s ease, visibility 0.2s ease;
      pointer-events: none;
      z-index: 100;
      display: ${isMobile ? 'none' : 'block'};
    `;

    marker.appendChild(dot);
    marker.appendChild(pulse);
    el.appendChild(marker);
    el.appendChild(tooltip);

    // Hover effects - only on desktop
    if (!isMobile) {
      el.addEventListener("mouseenter", () => {
        dot.style.transform = "scale(1.25)";
        dot.style.boxShadow = "0 6px 24px rgba(180, 120, 140, 0.5), 0 3px 10px rgba(0, 0, 0, 0.15)";
        tooltip.style.opacity = "1";
        tooltip.style.visibility = "visible";
      });

      el.addEventListener("mouseleave", () => {
        dot.style.transform = isActive ? "scale(1.15)" : "scale(1)";
        dot.style.boxShadow = "0 4px 16px rgba(180, 120, 140, 0.4), 0 2px 6px rgba(0, 0, 0, 0.1)";
        if (!isActive) {
          tooltip.style.opacity = "0";
          tooltip.style.visibility = "hidden";
        }
      });
    }

    // Keep tooltip visible if active (desktop only)
    if (isActive && !isMobile) {
      tooltip.style.opacity = "1";
      tooltip.style.visibility = "visible";
      dot.style.transform = "scale(1.15)";
      dot.style.boxShadow = "0 6px 24px rgba(180, 120, 140, 0.5), 0 3px 10px rgba(0, 0, 0, 0.15)";
    }

    return el;
  }, [isMobile]);

  // Inject CSS for pulse animation early (before map loads)
  useEffect(() => {
    const existingStyle = document.getElementById('zfp-marker-animations');
    if (!existingStyle) {
      const style = document.createElement("style");
      style.id = 'zfp-marker-animations';
      style.textContent = `
        /* Vivid glowing aura pulse */
        @keyframes pinAuraPulse {
          0%   { transform: scale(0.5); opacity: 0.3; }
          50%  { transform: scale(1.3); opacity: 0.8; }
          100% { transform: scale(0.5); opacity: 0.3; }
        }
        
        /* Respect reduced motion preference */
        @media (prefers-reduced-motion: reduce) {
          .zfp-marker__pulse {
            animation: none !important;
            opacity: 0.35 !important;
            transform: scale(0.95) !important;
          }
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  // Initialize map
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;
    if (typeof window === 'undefined') return;

    let mounted = true;

    const initMap = async () => {
      try {
        // Dynamically import maplibre-gl to catch loading errors
        const maplibregl = await import('maplibre-gl');
        await import('maplibre-gl/dist/maplibre-gl.css');
        
        if (!mounted || !mapContainerRef.current) return;

        const map = new maplibregl.default.Map({
          container: mapContainerRef.current,
          style: MAP_STYLE,
          center: CZECH_CENTER,
          zoom: isMobile ? CZECH_ZOOM_MOBILE : CZECH_ZOOM,
          minZoom: 5,
          maxZoom: 16,
          attributionControl: false,
          // Disable scroll zoom on mobile to prevent accidental zooming
          scrollZoom: !isMobile,
        });

        // Add navigation control (zoom buttons) - bottom-right on mobile, top-right on desktop
        map.addControl(
          new maplibregl.default.NavigationControl({ showCompass: false }),
          isMobile ? "bottom-right" : "top-right"
        );

        map.addControl(
          new maplibregl.default.AttributionControl({ compact: true }),
          "bottom-left"
        );

        mapInstanceRef.current = map;

        // Add markers after map loads
        map.on("load", () => {
          if (!mounted) return;
          
          setMapLoaded(true);

          // Add custom CSS for map controls
          const existingStyle = document.getElementById('map-elegant-style');
          if (!existingStyle) {
            const style = document.createElement("style");
            style.id = 'map-elegant-style';
            style.textContent = `
              /* Elegant minimal zoom controls */
              .maplibregl-ctrl-group {
                background: rgba(255, 255, 255, 0.95) !important;
                border: 1px solid hsl(40, 10%, 88%) !important;
                box-shadow: 0 2px 8px rgba(0,0,0,0.06) !important;
                border-radius: 0 !important;
              }
              .maplibregl-ctrl-group button {
                width: ${isMobile ? '36px' : '32px'} !important;
                height: ${isMobile ? '36px' : '32px'} !important;
                border: none !important;
              }
              .maplibregl-ctrl-group button:hover {
                background: hsl(40, 15%, 96%) !important;
              }
              .maplibregl-ctrl-group button + button {
                border-top: 1px solid hsl(40, 10%, 90%) !important;
              }
              /* Discreet attribution */
              .maplibregl-ctrl-attrib {
                background: rgba(255, 255, 255, 0.7) !important;
                font-size: 10px !important;
                padding: 2px 6px !important;
                color: hsl(0, 0%, 55%) !important;
              }
              .maplibregl-ctrl-attrib a {
                color: hsl(0, 0%, 45%) !important;
              }
              /* Position controls for mobile */
              @media (max-width: 1024px) {
                .maplibregl-ctrl-bottom-right {
                  right: 12px !important;
                  bottom: 12px !important;
                }
              }
            `;
            document.head.appendChild(style);
          }

          // Validate coordinates before creating markers
          projects.forEach((project, index) => {
            // Validate lat/lng are in correct ranges
            const lat = project.gps_lat;
            const lng = project.gps_lng;
            
            if (lat < -90 || lat > 90) {
              console.error(`Invalid latitude for ${project.nazev}: ${lat}`);
              return;
            }
            if (lng < -180 || lng > 180) {
              console.error(`Invalid longitude for ${project.nazev}: ${lng}`);
              return;
            }
            
            const el = createMarkerElement(project, false, index);

            // MapLibre uses [lng, lat] order (GeoJSON standard)
            const marker = new maplibregl.default.Marker({ 
              element: el,
              anchor: 'center' // Explicitly set anchor to center
            })
              .setLngLat([lng, lat])
              .addTo(map);

            el.addEventListener("click", () => {
              focusOnProject(project);
            });

            markersRef.current.push(marker);
          });

          // Handle deep link
          if (projectSlug) {
            const project = projects.find((p) => p.slug === projectSlug);
            if (project) {
              setTimeout(() => focusOnProject(project), 500);
            }
          }
        });

        // Force map resize after layout settles
        map.on("idle", () => {
          map.resize();
        });

        map.on("error", (e) => {
          console.warn("Map error:", e);
          if (mounted) setMapError(true);
        });

      } catch (error) {
        console.warn("Failed to initialize map:", error);
        if (mounted) setMapError(true);
      }
    };

    initMap();

    // Handle window resize to recalculate map size
    const handleResize = () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.resize();
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      mounted = false;
      window.removeEventListener('resize', handleResize);
      markersRef.current.forEach((marker) => marker?.remove?.());
      markersRef.current = [];
      mapInstanceRef.current?.remove?.();
      mapInstanceRef.current = null;
    };
  }, [projectSlug, focusOnProject, createMarkerElement, isMobile]);

  // Update marker styles when selection changes
  useEffect(() => {
    if (!mapInstanceRef.current || !mapLoaded) return;

    markersRef.current.forEach((marker, index) => {
      const project = projects[index];
      const isActive = selectedProject?.id === project.id;
      const el = marker?.getElement?.();
      if (!el) return;

      const markerInner = el.querySelector(".zfp-marker") as HTMLElement;
      const dot = el.querySelector(".zfp-marker__dot") as HTMLElement;
      const pulse = el.querySelector(".zfp-marker__pulse") as HTMLElement;
      const tooltip = el.querySelector(".zfp-marker__tooltip") as HTMLElement;

      if (markerInner) {
        const size = isMobile ? (isActive ? 20 : 18) : (isActive ? 16 : 14);
        markerInner.style.width = `${size}px`;
        markerInner.style.height = `${size}px`;
      }
      if (dot) {
        dot.style.transform = isActive ? "scale(1.1)" : "scale(1)";
      }
      if (pulse) {
        // Keep animation running, just adjust intensity for active state
        pulse.style.opacity = isActive ? "0.9" : (isMobile ? "0.5" : "0.7");
      }
      if (tooltip && !isMobile) {
        tooltip.style.opacity = isActive ? "1" : "0";
        tooltip.style.visibility = isActive ? "visible" : "hidden";
      }
    });
  }, [selectedProject, mapLoaded, isMobile]);

  // Fly to project ONLY when a NEW project is selected (not on deselect)
  useEffect(() => {
    const currentId = selectedProject?.id ?? null;
    const prevId = prevSelectedIdRef.current;
    
    // Only fly if we're selecting a NEW project (not deselecting or same project)
    if (selectedProject && mapInstanceRef.current && mapLoaded && currentId !== prevId) {
      const targetZoom = isMobile ? FOCUSED_ZOOM_MOBILE : FOCUSED_ZOOM;
      mapInstanceRef.current.flyTo({
        center: [selectedProject.gps_lng, selectedProject.gps_lat],
        zoom: targetZoom,
        duration: 1500,
        essential: true,
      });
    }
    
    // Update prev ref
    prevSelectedIdRef.current = currentId;
  }, [selectedProject, mapLoaded, mapInstanceRef, isMobile]);

  if (mapError) {
    return <MapFallback />;
  }

  return (
    <div
      ref={mapContainerRef}
      className="absolute inset-0 w-full h-full"
      style={{
        transform: 'none',
        filter: 'none',
        perspective: 'none',
        backdropFilter: 'none',
      }}
    />
  );
};

const Mapa = () => {
  const [searchParams] = useSearchParams();
  const projectSlug = searchParams.get("projectSlug");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const mapInstanceRef = useRef<any>(null);
  const t = useT("mapa", cz);
  const { lang } = useLang();
  
  // Check if mobile/tablet
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const getProjectCountLabel = () => {
    const count = projects.length;
    if (count === 1) return t("projectCount1");
    if (count >= 2 && count <= 4) return t("projectCount234");
    return t("projectCount5plus");
  };

  // Close panel AND reset map to CZ
  const handleClosePanel = useCallback(() => {
    setSelectedProject(null);
    // Reset map to CZ after closing
    queueMicrotask(() => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.fitBounds(CZ_BOUNDS, {
          padding: isMobile ? 30 : 40,
          duration: 800,
        });
      }
    });
  }, [isMobile]);

  // Reset view to Czech Republic (explicit user action)
  const handleResetToCZ = useCallback(() => {
    setSelectedProject(null);
    // Fly to CZ bounds
    if (mapInstanceRef.current) {
      mapInstanceRef.current.fitBounds(CZ_BOUNDS, {
        padding: isMobile ? 30 : 40,
        duration: 800,
      });
    }
  }, [isMobile]);

  // Focus on a specific project
  const focusOnProject = useCallback((project: typeof projects[0]) => {
    setSelectedProject(project);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Map Section - responsive height */}
      <section className={`pt-20 lg:pt-20 flex flex-col ${isMobile ? 'h-[calc(70vh)]' : 'h-screen'}`}>
        {/* Optional: Minimal title on mobile */}
        {isMobile && (
          <div className="px-4 py-3 bg-ivory border-b border-border/30">
            <h1 className="text-sm font-display tracking-wide text-stone text-center">
              {t("mapTitle")}
            </h1>
          </div>
        )}

        <div className="flex-1 relative">
          {/* MapLibre GL Container with Error Boundary */}
          <ErrorBoundary fallback={<MapFallback />}>
            <MapInner
              projectSlug={projectSlug}
              selectedProject={selectedProject}
              focusOnProject={focusOnProject}
              mapInstanceRef={mapInstanceRef}
              isMobile={isMobile}
            />
          </ErrorBoundary>

          {/* Reset to Czech Republic Button - positioned appropriately */}
          <button
            onClick={handleResetToCZ}
            className={`absolute z-20 bg-white/95 hover:bg-white px-3 py-1.5 border border-border/50 shadow-sm transition-all hover:shadow-md group ${
              isMobile ? 'top-3 left-3' : 'top-4 right-14'
            }`}
            title={t("resetToCZTitle")}
          >
            <span className="text-xs font-body tracking-wider text-warm-gray group-hover:text-stone transition-colors">
              {t("resetToCZ")}
            </span>
          </button>

          {/* Project Count - discreet, hide when bottom sheet is open on mobile */}
          {(!isMobile || !selectedProject) && (
            <div className={`absolute z-20 bg-white/90 px-3 py-2 border border-border/50 ${
              isMobile ? 'top-3 right-3' : 'bottom-8 left-4'
            }`}>
              <p className="text-xs text-warm-gray font-body tracking-wide">
                {projects.length} {getProjectCountLabel()}
              </p>
            </div>
          )}

          {/* Desktop Side Panel - only on desktop */}
          {!isMobile && (
            <AnimatePresence>
              {selectedProject && (
                <motion.div
                  initial={{ x: "100%", opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: "100%", opacity: 0 }}
                  transition={{ type: "spring", damping: 25, stiffness: 200 }}
                  className="absolute top-0 right-0 h-full w-full max-w-md bg-white/98 backdrop-blur-sm border-l border-border shadow-elegant z-30 overflow-y-auto"
                >
                  {/* Close Button */}
                  <button
                    onClick={handleClosePanel}
                    className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center text-warm-gray hover:text-stone transition-colors bg-white/80"
                  >
                    <X size={20} strokeWidth={1.5} />
                  </button>

                  {/* Cover Image */}
                  <div className="aspect-[16/10] overflow-hidden relative">
                    <img
                      src={selectedProject.coverImage}
                      alt={selectedProject.nazev}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Status Badge */}
                    <ProjectStatusPills
                      statusPrimary={selectedProject.statusPrimary}
                      statusSecondary={selectedProject.statusSecondary}
                      variant="card"
                      className="mb-4"
                    />

                    {/* Title */}
                    <h2 className="text-stone text-2xl font-display mb-2">{selectedProject.nazev}</h2>
                    <p className="text-warm-gray text-sm font-body mb-6">
                      {selectedProject.mesto}, {selectedProject.region}
                    </p>

                    {/* Description */}
                    <p className="text-muted-foreground font-body text-sm leading-relaxed mb-8">
                      {selectedProject.kratky_popis}
                    </p>

                    {/* CTA */}
                    <Button variant="default" className="w-full bg-stone hover:bg-stone-light text-white" size="lg" asChild>
                      <Link to={`/${lang}/projekty/${selectedProject.slug}`}>{t("showProject")}</Link>
                    </Button>

                    {/* Web Link */}
                    {selectedProject.web_projektu ? (
                      <a
                        href={selectedProject.web_projektu}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-center text-sm text-stone hover:text-stone-light hover:underline mt-4 font-body tracking-wide"
                      >
                        {t("projectWeb")}
                      </a>
                    ) : (
                      <p className="text-center text-sm text-muted-foreground mt-4 font-body italic">
                        {t("projectWebSoon")}
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )}

          {/* Mobile Bottom Sheet */}
          {isMobile && (
            <AnimatePresence>
              {selectedProject && (
                <motion.div
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "100%" }}
                  transition={{ type: "spring", damping: 30, stiffness: 300 }}
                  className="absolute bottom-0 left-0 right-0 bg-white border-t border-border shadow-elegant z-30"
                >
                  {/* Handle bar */}
                  <div className="flex justify-center pt-3 pb-2">
                    <div className="w-10 h-1 bg-border rounded-full" />
                  </div>

                  {/* Close button */}
                  <button
                    onClick={handleClosePanel}
                    className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center text-warm-gray"
                  >
                    <X size={18} strokeWidth={1.5} />
                  </button>

                  {/* Content */}
                  <div className="px-5 pb-6">
                    {/* Status */}
                    <ProjectStatusPills
                      statusPrimary={selectedProject.statusPrimary}
                      statusSecondary={selectedProject.statusSecondary}
                      variant="card"
                      className="mb-3"
                    />

                    {/* Title & Location */}
                    <h3 className="text-stone text-lg font-display mb-1">{selectedProject.nazev}</h3>
                    <p className="text-warm-gray text-xs font-body mb-4">
                      {selectedProject.mesto}, {selectedProject.region}
                    </p>

                    {/* CTA */}
                    <Link
                      to={`/${lang}/projekty/${selectedProject.slug}`}
                      className="flex items-center justify-between w-full py-3 px-4 bg-stone text-white font-body text-sm tracking-wide"
                    >
                      <span>{t("showProject")}</span>
                      <ChevronRight size={18} strokeWidth={1.5} />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Mapa;
