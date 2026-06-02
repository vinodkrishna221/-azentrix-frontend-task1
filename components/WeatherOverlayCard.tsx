"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { X, MapPin, Droplets, Wind, Thermometer } from "lucide-react";
import { WeatherData } from "@/lib/mockData";

interface Props {
  weather: WeatherData | null;
  loading: boolean;
  error: string | null;
  onClose: () => void;
}

export default function WeatherOverlayCard({ weather, loading, error, onClose }: Props) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if ((weather || loading || error) && cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { x: 100, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
      );
    }
  }, [weather, loading, error]);

  if (!weather && !loading && !error) return null;

  return (
    <div className="absolute top-1/2 right-8 md:right-16 -translate-y-1/2 z-30 pointer-events-auto">
      <div 
        ref={cardRef}
        className="w-80 bg-neutral-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-6 text-white shadow-2xl relative"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/10 transition-colors"
        >
          <X size={18} />
        </button>

        {loading ? (
          <div className="flex flex-col items-center justify-center h-48 gap-4">
            <div className="w-8 h-8 border-2 border-[oklch(0.72_0.12_85)] border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-neutral-400 uppercase tracking-widest font-semibold">Scanning Atmosphere...</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center h-48 gap-2 text-center px-4">
            <MapPin size={32} className="text-rose-500 mb-2" />
            <p className="text-sm font-medium text-white">{error}</p>
          </div>
        ) : weather ? (
          <div className="flex flex-col gap-6">
            <div>
              <div className="flex items-center gap-2 text-[oklch(0.72_0.12_85)] mb-1">
                <MapPin size={14} />
                <span className="text-xs font-bold uppercase tracking-[0.2em]">GEO-LOCATION</span>
              </div>
              <h3 className="text-2xl font-bold font-display">{weather.city}</h3>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-6xl font-black font-display tracking-tighter">
                {weather.temp}°
              </span>
              <div className="flex flex-col items-end">
                <span className="text-xl font-medium">{weather.condition}</span>
                <span className="text-sm text-neutral-400 font-medium">H: {weather.tempMax}° L: {weather.tempMin}°</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-white/5">
                  <Droplets size={16} className="text-sky-400" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-neutral-400 uppercase tracking-wider font-semibold">Humidity</span>
                  <span className="text-sm font-bold">{weather.humidity}%</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-white/5">
                  <Wind size={16} className="text-[oklch(0.72_0.12_85)]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-neutral-400 uppercase tracking-wider font-semibold">Wind</span>
                  <span className="text-sm font-bold">{weather.windSpeed} km/h</span>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
