"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MapPin, Wind, Droplets, Eye, Sparkles, Navigation, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { WeatherData } from "@/lib/mockData";
import { playClick, playSuccess, playSwoosh } from "@/lib/audio";

interface WeatherCardProps {
  weather: WeatherData | null;
  isMock: boolean;
  loading: boolean;
  onSearch: (city: string) => void;
  onLocate: () => void;
}

export default function WeatherCard({ weather, isMock, loading, onSearch, onLocate }: WeatherCardProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [savedCities, setSavedCities] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("saved_cities") || "[]");
    setSavedCities(saved);
  }, []);

  const toggleSaveCity = () => {
    if (!weather) return;
    const isSaved = savedCities.includes(weather.city);
    let newSaved;
    if (isSaved) {
      newSaved = savedCities.filter(c => c !== weather.city);
      playClick();
    } else {
      newSaved = [...savedCities, weather.city];
      playSuccess();
    }
    localStorage.setItem("saved_cities", JSON.stringify(newSaved));
    setSavedCities(newSaved);
  };

  const navigateCity = (direction: 1 | -1) => {
    if (savedCities.length === 0) return;
    let idx = weather ? savedCities.indexOf(weather.city) : -1;
    if (idx === -1) {
      idx = direction === 1 ? 0 : savedCities.length - 1;
    } else {
      idx = (idx + direction + savedCities.length) % savedCities.length;
    }
    playSwoosh();
    onSearch(savedCities[idx]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      playClick();
      onSearch(searchQuery.trim());
    }
  };

  // Get condition-specific styling
  const getWeatherStyles = (icon: string) => {
    const defaultStyle = {
      glow: "from-indigo-500/10 via-neutral-900/20 to-transparent",
      border: "border-indigo-500/10",
      accent: "text-[oklch(0.55_0.12_245)]",
    };

    if (!icon) return defaultStyle;

    switch (icon) {
      case "Sunny":
        return {
          glow: "from-[var(--color-accent-gold)]/15 via-black/0 to-transparent dark:via-black/20",
          border: "border-[var(--color-accent-gold)]/20",
          accent: "text-[var(--color-accent-gold)]",
        };
      case "Cloudy":
        return {
          glow: "from-neutral-400/15 via-black/0 to-transparent dark:via-black/20",
          border: "border-neutral-400/20",
          accent: "text-neutral-400",
        };
      case "Rainy":
        return {
          glow: "from-sky-500/15 via-black/0 to-transparent dark:via-black/20",
          border: "border-sky-500/20",
          accent: "text-sky-400",
        };
      case "Stormy":
        return {
          glow: "from-violet-600/15 via-black/0 to-transparent dark:via-black/20",
          border: "border-violet-500/20",
          accent: "text-violet-400",
        };
      case "Snow":
        return {
          glow: "from-sky-200/15 via-black/0 to-transparent dark:via-black/20",
          border: "border-sky-200/20",
          accent: "text-sky-200",
        };
      case "Misty":
        return {
          glow: "from-zinc-500/15 via-black/0 to-transparent dark:via-black/20",
          border: "border-zinc-500/20",
          accent: "text-zinc-400",
        };
      case "Night":
        return {
          glow: "from-[oklch(0.55_0.12_245)]/15 via-black/0 to-transparent dark:via-black/20",
          border: "border-[oklch(0.55_0.12_245)]/20",
          accent: "text-[oklch(0.55_0.12_245)]",
        };
      default:
        return defaultStyle;
    }
  };

  const activeStyles = getWeatherStyles(weather?.icon || "Sunny");

  // Render highly aesthetic vector illustrations instead of generic icons
  const renderWeatherVector = (icon: string) => {
    switch (icon) {
      case "Sunny":
        return (
          <svg className="w-20 h-20 text-[var(--color-accent-gold)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="4" className="animate-[spin_20s_linear_infinite]" />
            <path strokeLinecap="round" d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
        );
      case "Cloudy":
        return (
          <svg className="w-20 h-20 text-neutral-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M20 17.58A5 5 0 0018 8h-1.26A8 8 0 104 16.25" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 16a3 3 0 013-3h.25" />
          </svg>
        );
      case "Rainy":
        return (
          <svg className="w-20 h-20 text-sky-400 animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M20 17.58A5 5 0 0018 8h-1.26A8 8 0 104 16.25M8 21v-2M12 21v-3M16 21v-2" />
          </svg>
        );
      case "Stormy":
        return (
          <svg className="w-20 h-20 text-violet-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 16.9A5 5 0 0018 8h-1.26A8 8 0 104 16.25M13 11l-3 5h3.5L10 21" />
          </svg>
        );
      case "Snow":
        return (
          <svg className="w-20 h-20 text-sky-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M20 17.58A5 5 0 0018 8h-1.26A8 8 0 104 16.25M8 20h.01M12 20h.01M16 20h.01M10 17h.01M14 17h.01" />
          </svg>
        );
      case "Misty":
        return (
          <svg className="w-20 h-20 text-zinc-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" d="M8 9h8M6 12h12M9 15h6M7 18h10" />
          </svg>
        );
      case "Night":
        return (
          <svg className="w-20 h-20 text-[oklch(0.55_0.12_245)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
          </svg>
        );
      default:
        return (
          <svg className="w-20 h-20 text-[var(--color-accent-gold)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10" />
          </svg>
        );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 15 }}
      className={`relative rounded-[2rem] border ${activeStyles.border} bg-gradient-to-br ${activeStyles.glow} bg-white/70 dark:bg-neutral-950/20 p-6 md:p-8 backdrop-blur-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-xl flex flex-col justify-between overflow-hidden transition-all duration-700 min-h-[480px] h-full`}
    >
      {/* Absolute Beam Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 dark:bg-white/5 rounded-full blur-3xl pointer-events-none" />

      {/* Weather Header Panel */}
      <div className="w-full">
        {/* Search Bar Block */}
        <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
          {/* Spring Stretching Search Input */}
          <motion.div
            className={`flex-1 flex items-center h-12 px-4 rounded-2xl border bg-black/[0.01] dark:bg-white/[0.01] transition-colors overflow-hidden ${
              isFocused
                ? "border-[var(--color-accent-gold)] ring-1 ring-[var(--color-accent-gold)]"
                : "border-black/10 dark:border-white/10"
            }`}
            animate={{ scale: isFocused ? 1.02 : 1 }}
            transition={{ type: "spring", stiffness: 120, damping: 14 }}
          >
            <Search className="w-4 h-4 text-neutral-400 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="Search global city..."
              className="w-full h-full bg-transparent border-none outline-none pl-3 text-sm text-neutral-800 dark:text-neutral-100 placeholder-neutral-400 dark:placeholder-neutral-500 font-medium"
            />
          </motion.div>

          {/* Locate Button */}
          <motion.button
            type="button"
            onClick={onLocate}
            disabled={loading}
            className="w-12 h-12 flex items-center justify-center rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.01] dark:bg-white/[0.01] hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-100 transition-colors shrink-0"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Locate me"
          >
            <Navigation className="w-4 h-4" />
          </motion.button>
        </form>

        {/* Offline Badge */}
        {isMock && weather && (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 text-[10px] font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest w-fit mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[var(--color-accent-gold)] animate-pulse" />
            <span>Offline Curated</span>
          </div>
        )}

        {/* City Info & Navigation */}
        {weather && (
          <div className="flex items-center justify-between">
            <div className="space-y-1 relative">
              {/* Navigate Left */}
              {savedCities.length > 0 && (
                <button onClick={() => navigateCity(-1)} className="absolute -left-6 top-1/2 -translate-y-1/2 p-1 text-neutral-400 hover:text-neutral-800 dark:hover:text-white transition-colors">
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}
              
              <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-white flex items-center gap-2 font-display">
                <MapPin className={`w-6 h-6 shrink-0 ${activeStyles.accent}`} />
                <span>{weather.city}</span>
                <button onClick={toggleSaveCity} className="ml-1 focus:outline-none transition-transform hover:scale-110 active:scale-95">
                  <Star className={`w-5 h-5 transition-colors ${savedCities.includes(weather.city) ? "fill-[var(--color-accent-gold)] text-[var(--color-accent-gold)]" : "text-neutral-400 dark:text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-300"}`} />
                </button>
              </h2>
              <p className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest pl-8">
                {weather.condition}
              </p>

              {/* Navigate Right */}
              {savedCities.length > 0 && (
                <button onClick={() => navigateCity(1)} className="absolute -right-6 top-1/2 -translate-y-1/2 p-1 text-neutral-400 hover:text-neutral-800 dark:hover:text-white transition-colors">
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={weather?.city || "empty"}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="flex-1 flex flex-col justify-center"
        >
          {/* Main Temperature display */}
      {weather && (
        <div className="flex flex-col items-center justify-center my-6">
          {/* Vector Illustration */}
          <div className="mb-4 relative">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
            >
              {renderWeatherVector(weather.icon)}
            </motion.div>
          </div>

          {/* Large Degree */}
          <div className="text-center relative">
            <span className="text-7xl md:text-8xl font-black tracking-tighter text-neutral-900 dark:text-white select-none font-display">
              {weather.temp}°
            </span>
            <div className="text-xs font-semibold text-neutral-400 dark:text-neutral-500 tracking-wider mt-1 uppercase">
              Feels like {weather.feelsLike}° • {weather.tempMin}° / {weather.tempMax}°
            </div>
          </div>
        </div>
      )}

      {/* Micro-Metrics row */}
      {weather && (
        <div className="grid grid-cols-3 gap-2.5 pt-6 border-t border-black/5 dark:border-white/5">
          {/* Wind Speed */}
          <div className="flex flex-col items-center gap-1 p-2.5 rounded-2xl bg-black/[0.01] dark:bg-white/[0.01] border border-black/[0.02] dark:border-white/[0.01]">
            <Wind className="w-4 h-4 text-neutral-400 shrink-0" />
            <span className="text-xs font-bold text-neutral-800 dark:text-neutral-200 mt-1 select-none font-display">
              {weather.windSpeed} km/h
            </span>
            <span className="text-[9px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
              Wind
            </span>
          </div>

          {/* Humidity */}
          <div className="flex flex-col items-center gap-1 p-2.5 rounded-2xl bg-black/[0.01] dark:bg-white/[0.01] border border-black/[0.02] dark:border-white/[0.01]">
            <Droplets className="w-4 h-4 text-neutral-400 shrink-0" />
            <span className="text-xs font-bold text-neutral-800 dark:text-neutral-200 mt-1 select-none font-display">
              {weather.humidity}%
            </span>
            <span className="text-[9px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
              Humidity
            </span>
          </div>

          {/* Visibility */}
          <div className="flex flex-col items-center gap-1 p-2.5 rounded-2xl bg-black/[0.01] dark:bg-white/[0.01] border border-black/[0.02] dark:border-white/[0.01]">
            <Eye className="w-4 h-4 text-neutral-400 shrink-0" />
            <span className="text-xs font-bold text-neutral-800 dark:text-neutral-200 mt-1 select-none font-display">
              {weather.visibility} km
            </span>
            <span className="text-[9px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
              Visibility
            </span>
          </div>
        </div>
      )}

      {/* 7-Day Forecast */}
      {weather && weather.forecast && weather.forecast.length > 0 && (
        <div className="mt-6 pt-5 border-t border-black/5 dark:border-white/5">
          <div className="flex justify-between items-end gap-1">
            {weather.forecast.map((day, i) => {
              // Calculate relative height for the temperature bar
              const weekMax = Math.max(...weather.forecast!.map(d => d.max));
              const weekMin = Math.min(...weather.forecast!.map(d => d.min));
              const range = weekMax - weekMin || 1;
              const bottomPercent = ((day.min - weekMin) / range) * 100;
              const heightPercent = ((day.max - day.min) / range) * 100;

              return (
                <div key={i} className="flex flex-col items-center gap-1.5 w-full">
                  <span className="text-[9px] font-bold text-neutral-500 dark:text-neutral-400 uppercase">
                    {i === 0 ? "Tdy" : new Date(day.date).toLocaleDateString("en-US", { weekday: 'short' })}
                  </span>
                  
                  {/* Tiny Icon representation */}
                  <div className="w-5 h-5 flex items-center justify-center">
                    {day.icon === "Sunny" && <div className="w-3 h-3 rounded-full bg-[var(--color-accent-gold)]" />}
                    {day.icon === "Cloudy" && <div className="w-3 h-2 rounded-full bg-neutral-400" />}
                    {day.icon === "Rainy" && <div className="w-3 h-3 rounded-full bg-sky-400 animate-pulse" />}
                    {day.icon === "Stormy" && <div className="w-3 h-3 bg-violet-400 rotate-45" />}
                    {day.icon === "Snow" && <div className="w-3 h-3 bg-sky-200 rounded-sm" />}
                    {day.icon === "Misty" && <div className="w-3 h-1 bg-zinc-400" />}
                    {day.icon === "Night" && <div className="w-3 h-3 rounded-full bg-indigo-900 border-l border-white/50" />}
                  </div>

                  {/* Range Bar */}
                  <div className="h-14 w-1.5 rounded-full bg-black/5 dark:bg-white/5 relative overflow-hidden flex flex-col justify-end">
                    <div 
                      className="absolute w-full rounded-full bg-gradient-to-t from-neutral-300 to-neutral-500 dark:from-neutral-700 dark:to-neutral-400"
                      style={{ 
                        height: `${Math.max(15, heightPercent)}%`, 
                        bottom: `${bottomPercent}%` 
                      }} 
                    />
                  </div>
                  
                  <span className="text-[9px] font-bold text-neutral-800 dark:text-neutral-200 font-display">
                    {day.max}°
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
      </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
