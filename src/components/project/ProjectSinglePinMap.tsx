import { useEffect, useRef, useState, useCallback } from "react";
import { Button } from "@/components/ui/button";

const MAP_STYLE = "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json";
const CZECH_BOUNDS: [[number, number], [number, number]] = [
  [12.09, 48.55],
  [18.87, 51.06]
];
const FOCUSED_ZOOM = 13;

interface MapPin {
  id: string;
  lat: number;
  lng: number;
  label: string;
}

interface ProjectSinglePinMapProps {
  pin: MapPin;
  projectName?: string;
}

export const ProjectSinglePinMap = ({ pin, projectName }: ProjectSinglePinMapProps) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const markerRef = useRef<any>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapError, setMapError] = useState(false);

  const createMarkerElement = useCallback(() => {
    const el = document.createElement("div");
    el.style.cssText = `
      position: relative;
      cursor: pointer;
      width: 20px;
      height: 20px;
    `;

    const dot = document.createElement("span");
    dot.style.cssText = `
      position: absolute;
      inset: 0;
      border-radius: 999px;
      background: #8FA3B8;
      border: 2px solid rgba(255, 255, 255, 0.9);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
    `;

    const pulse = document.createElement("span");
    pulse.style.cssText = `
      position: absolute;
      left: 50%;
      top: 50%;
      width: 20px;
      height: 20px;
      border-radius: 999px;
      transform: translate(-50%, -50%) scale(1);
      background: rgba(143, 163, 184, 0.4);
      animation: projectMapPulse 2.5s ease-in-out infinite;
    `;

    el.appendChild(pulse);
    el.appendChild(dot);
    return el;
  }, []);

  useEffect(() => {
    const existingStyle = document.getElementById('project-map-pulse');
    if (!existingStyle) {
      const style = document.createElement("style");
      style.id = 'project-map-pulse';
      style.textContent = `
        @keyframes projectMapPulse {
          0% { transform: translate(-50%, -50%) scale(1); opacity: 0.4; }
          100% { transform: translate(-50%, -50%) scale(2); opacity: 0; }
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;
    // Don't render map if coordinates are invalid/placeholder
    if (!pin.lat || !pin.lng || (pin.lat === 0 && pin.lng === 0)) {
      setMapError(true);
      return;
    }

    let mounted = true;

    const initMap = async () => {
      try {
        const maplibregl = await import('maplibre-gl');
        await import('maplibre-gl/dist/maplibre-gl.css');

        if (!mounted || !mapContainerRef.current) return;

        const map = new maplibregl.default.Map({
          container: mapContainerRef.current,
          style: MAP_STYLE,
          center: [pin.lng, pin.lat],
          zoom: FOCUSED_ZOOM,
          minZoom: 5,
          maxZoom: 16,
          attributionControl: false,
        });

        map.addControl(
          new maplibregl.default.NavigationControl({ showCompass: false }),
          "top-right"
        );

        mapRef.current = map;

        map.on("load", () => {
          if (!mounted) return;
          setMapLoaded(true);

          const el = createMarkerElement();
          const marker = new maplibregl.default.Marker({ element: el, anchor: 'center' })
            .setLngLat([pin.lng, pin.lat])
            .addTo(map);
          markerRef.current = marker;
        });

        map.on("error", () => {
          if (mounted) setMapError(true);
        });
      } catch {
        if (mounted) setMapError(true);
      }
    };

    initMap();

    return () => {
      mounted = false;
      markerRef.current?.remove?.();
      mapRef.current?.remove?.();
      mapRef.current = null;
    };
  }, [pin.lat, pin.lng, createMarkerElement]);

  const handleResetToCZ = useCallback(() => {
    if (mapRef.current) {
      mapRef.current.fitBounds(CZECH_BOUNDS, { padding: 40, duration: 800 });
    }
  }, []);

  const handleFocusProject = useCallback(() => {
    if (mapRef.current) {
      mapRef.current.flyTo({
        center: [pin.lng, pin.lat],
        zoom: FOCUSED_ZOOM,
        duration: 1000,
      });
    }
  }, [pin.lat, pin.lng]);

  if (mapError) {
    return (
      <div className="aspect-[16/9] bg-ivory flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 mx-auto mb-3 rounded-full bg-sand flex items-center justify-center">
            <svg className="w-5 h-5 text-warm-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <p className="text-warm-gray text-sm font-body">{pin.label || projectName || "Mapa"}</p>
          <p className="text-warm-gray/70 text-xs mt-1">Souřadnice připravujeme</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <div ref={mapContainerRef} className="aspect-[16/9] w-full" />
      {mapLoaded && (
        <div className="absolute top-4 left-4 flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleResetToCZ}
            className="bg-white/95 text-charcoal hover:bg-white text-xs"
          >
            Celá ČR
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleFocusProject}
            className="bg-white/95 text-charcoal hover:bg-white text-xs"
          >
            {pin.label || projectName || "Projekt"}
          </Button>
        </div>
      )}
    </div>
  );
};
