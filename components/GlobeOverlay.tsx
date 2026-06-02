"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { X } from "lucide-react";
import { gsap } from "gsap";
import WeatherOverlayCard from "./WeatherOverlayCard";
import { fetchWeather } from "@/lib/api";
import { WeatherData } from "@/lib/mockData";

// Dynamically import Globe to avoid SSR "window is not defined" errors
const Globe = dynamic(() => import("react-globe.gl"), { ssr: false });

interface GlobeOverlayProps {
  onClose: () => void;
}

export default function GlobeOverlay({ onClose }: GlobeOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const globeContainerRef = useRef<HTMLDivElement>(null);
  const [countries, setCountries] = useState({ features: [] });
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  
  const [selectedWeather, setSelectedWeather] = useState<WeatherData | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState<string | null>(null);

  // Load GeoJSON for countries
  useEffect(() => {
    fetch("https://raw.githubusercontent.com/vasturiano/react-globe.gl/master/example/datasets/ne_110m_admin_0_countries.geojson")
      .then((res) => res.json())
      .then(setCountries)
      .catch((err) => console.error("Error loading countries geojson", err));
  }, []);

  // Handle window resize for Globe dimensions
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    handleResize(); // initial set
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Cinematic Entrance Animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background blur fade in
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0, backdropFilter: "blur(0px)" },
        { opacity: 1, backdropFilter: "blur(16px)", duration: 0.8, ease: "power3.out" }
      );
      // Globe scale in
      gsap.fromTo(
        globeContainerRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2, ease: "expo.out", delay: 0.2 }
      );
    });
    return () => ctx.revert();
  }, []);

  // Animate Out before closing
  const handleClose = () => {
    gsap.to(overlayRef.current, {
      opacity: 0,
      backdropFilter: "blur(0px)",
      duration: 0.5,
      ease: "power2.in",
      onComplete: onClose,
    });
  };

  const handleGlobeClick = async ({ lat, lng }: { lat: number; lng: number }) => {
    setWeatherLoading(true);
    setWeatherError(null);
    setSelectedWeather(null);
    
    try {
      const response = await fetchWeather(`coords:${lat},${lng}`);
      
      // If we fall back to the mock (which sets city to "Local Area"), fetch the actual city name
      if (response.data && response.data.city === "Local Area") {
        try {
          const geoRes = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`);
          const geoData = await geoRes.json();
          const locationName = geoData.city || geoData.locality || geoData.principalSubdivision || geoData.countryName;
          if (locationName) {
            response.data.city = locationName;
          }
        } catch(e) {
          console.warn("Reverse geocoding failed", e);
        }
      }

      setSelectedWeather(response.data);
    } catch (e: any) {
      setWeatherError("Failed to lock onto atmospheric data for these coordinates.");
    } finally {
      setWeatherLoading(false);
    }
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md"
    >
      <button
        onClick={handleClose}
        className="absolute top-6 right-6 md:top-8 md:right-8 p-3 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-white transition-all hover:rotate-90 duration-300 z-[60]"
      >
        <X size={24} />
      </button>

      <div ref={globeContainerRef} className="absolute inset-0 flex items-center justify-center pointer-events-auto cursor-crosshair">
        {windowSize.width > 0 && (
          <Globe
            width={windowSize.width}
            height={windowSize.height}
            globeImageUrl="//unpkg.com/three-globe/example/img/earth-dark.jpg"
            bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
            backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"
            hexPolygonsData={countries.features}
            hexPolygonResolution={3}
            hexPolygonMargin={0.3}
            hexPolygonColor={() => "rgba(14, 165, 233, 0.4)"} // glowing blue-ish
            onGlobeClick={handleGlobeClick}
            atmosphereColor="#0ea5e9"
            atmosphereAltitude={0.15}
          />
        )}
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 text-xs font-semibold uppercase tracking-[0.25em] z-[60] pointer-events-none">
        Click anywhere on the grid to establish atmospheric uplink
      </div>

      <WeatherOverlayCard 
        weather={selectedWeather}
        loading={weatherLoading}
        error={weatherError}
        onClose={() => {
          setSelectedWeather(null);
          setWeatherError(null);
        }}
      />
    </div>
  );
}
