"use client";

import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ShieldAlert, Sparkles, AlertCircle, Compass, Globe as GlobeIcon } from "lucide-react";
import { fetchWeather, fetchNews, ApiResponse } from "@/lib/api";
import { WeatherData, NewsArticle } from "@/lib/mockData";

// Components
import WeatherCard from "@/components/WeatherCard";
import NewsFeed from "@/components/NewsFeed";
import ModeToggle from "@/components/ModeToggle";
import ApiSettingsModal from "@/components/ApiSettingsModal";
import SkeletonLoader from "@/components/SkeletonLoader";
import ErrorState from "@/components/ErrorState";
import GlobeOverlay from "@/components/GlobeOverlay";

export default function DashboardPage() {
  // State variables
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isWeatherMock, setIsWeatherMock] = useState(true);
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [weatherError, setWeatherError] = useState<string | null>(null);

  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [isNewsMock, setIsNewsMock] = useState(true);
  const [newsLoading, setNewsLoading] = useState(true);
  const [newsError, setNewsError] = useState<string | null>(null);
  
  const [activeCategory, setActiveCategory] = useState("general");
  const [searchCity, setSearchCity] = useState("");
  const [showGlobe, setShowGlobe] = useState(false);

  // Animation Refs
  const headerRef = useRef<HTMLDivElement>(null);
  const weatherRef = useRef<HTMLDivElement>(null);
  const newsRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);

  // Weather-based Aurora configurations
  const getAuroraColors = (icon: string) => {
    switch (icon) {
      case "Sunny":
        return {
          glow1: "bg-[oklch(0.85_0.12_60)]/25 dark:bg-[oklch(0.72_0.12_85)]/5",
          glow2: "bg-[oklch(0.9_0.1_80)]/25 dark:bg-amber-400/5",
        };
      case "Rainy":
      case "Stormy":
        return {
          glow1: "bg-[oklch(0.85_0.1_220)]/20 dark:bg-sky-500/5",
          glow2: "bg-[oklch(0.8_0.1_280)]/20 dark:bg-violet-600/5",
        };
      case "Cloudy":
      case "Misty":
        return {
          glow1: "bg-neutral-300/30 dark:bg-zinc-400/5",
          glow2: "bg-stone-300/30 dark:bg-slate-400/5",
        };
      case "Snow":
        return {
          glow1: "bg-sky-100/40 dark:bg-sky-200/5",
          glow2: "bg-cyan-100/40 dark:bg-teal-100/5",
        };
      case "Night":
        return {
          glow1: "bg-[oklch(0.85_0.1_250)]/25 dark:bg-[oklch(0.55_0.12_245)]/5",
          glow2: "bg-indigo-300/25 dark:bg-indigo-900/5",
        };
      default:
        return {
          glow1: "bg-[oklch(0.85_0.12_60)]/25 dark:bg-[oklch(0.55_0.12_245)]/5",
          glow2: "bg-[oklch(0.9_0.1_80)]/25 dark:bg-[oklch(0.72_0.12_85)]/5",
        };
    }
  };

  const auroras = getAuroraColors(weather?.icon || "Sunny");

  // GSAP Cinematic Entrance reveal
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial opacity to prevent flash
      gsap.set([headerRef.current, weatherRef.current, newsRef.current], {
        opacity: 0,
        y: 40,
      });

      // Stagger Reveal Timeline
      gsap.to([headerRef.current, weatherRef.current, newsRef.current], {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power4.out",
        delay: 0.3,
        onComplete: () => {
          gsap.set([headerRef.current, weatherRef.current, newsRef.current], {
            clearProps: "transform",
          });
        },
      });
    });

    return () => ctx.revert();
  }, []);

  // Fetch Weather wrapper
  const handleFetchWeather = async (cityQuery: string) => {
    setWeatherLoading(true);
    setWeatherError(null);
    try {
      const response = await fetchWeather(cityQuery);
      setWeather(response.data);
      setIsWeatherMock(response.isMock);
      setWeatherError(response.error || null);
    } catch (e: any) {
      setWeatherError(e.message || "Failed to load weather data");
    } finally {
      setWeatherLoading(false);
    }
  };

  // Fetch News wrapper
  const handleFetchNews = async (cat: string) => {
    if (cat === "Saved") {
      setNewsLoading(false);
      setNewsError(null);
      const saved = JSON.parse(localStorage.getItem("saved_articles") || "[]");
      setArticles(saved);
      setIsNewsMock(false);
      return;
    }

    setNewsLoading(true);
    setNewsError(null);
    try {
      const response = await fetchNews(cat);
      setArticles(response.data);
      setIsNewsMock(response.isMock);
      setNewsError(response.error || null);
    } catch (e: any) {
      setNewsError(e.message || "Failed to load news headlines");
    } finally {
      setNewsLoading(false);
    }
  };

  // Initialize Geolocation & fallbacks on mount
  useEffect(() => {
    handleFetchNews(activeCategory);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          handleFetchWeather(`coords:${lat},${lon}`);
        },
        (error) => {
          console.warn("Geolocation denied or failed. Fallback to Paris.", error);
          handleFetchWeather("Paris");
        },
        { timeout: 8000 }
      );
    } else {
      handleFetchWeather("Paris");
    }
  }, []);

  // On news category change
  const handleCategoryChange = (newCat: string) => {
    setActiveCategory(newCat);
    handleFetchNews(newCat);
  };

  // On Manual weather retry or settings updates
  const handleSettingsSave = () => {
    if (weather) {
      handleFetchWeather(weather.city);
    } else {
      handleFetchWeather("Paris");
    }
    handleFetchNews(activeCategory);
  };

  // Manual Geolocation trigger
  const handleLocateMe = () => {
    if (navigator.geolocation) {
      setWeatherLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          handleFetchWeather(`coords:${lat},${lon}`);
        },
        (error) => {
          setWeatherError("Geolocation permission denied by browser. Configure in settings.");
          setWeatherLoading(false);
        }
      );
    } else {
      setWeatherError("Geolocation is not supported by your browser.");
    }
  };

  return (
    <div className="relative min-h-screen w-full py-8 px-4 md:px-8 xl:px-16 overflow-hidden flex flex-col justify-between z-10">
      
      {/* 2. Dynamic Pulsing Weather Auroras in Background */}
      <div ref={backgroundRef} className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Glow Layer 1 */}
        <div className={`weather-aurora aurora-animate absolute -top-20 -left-20 w-[45vw] h-[45vw] ${auroras.glow1}`} />
        {/* Glow Layer 2 */}
        <div className={`weather-aurora aurora-animate absolute top-[40vh] -right-20 w-[35vw] h-[35vw] ${auroras.glow2}`} />
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col gap-8 z-10">
        
        {/* Header Module */}
        <header
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-center justify-between gap-4 border border-amber-500/15 dark:border-amber-400/10 p-6 rounded-[24px] bg-white/40 dark:bg-neutral-950/50 backdrop-blur-2xl shadow-[0_8px_32px_0_rgba(0,0,0,0.03),0_0_15px_rgba(212,175,55,0.03)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5),0_0_30px_rgba(212,175,55,0.08)] transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.06),0_0_25px_rgba(212,175,55,0.05)] dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_40px_rgba(212,175,55,0.12)]"
          id="header-module"
        >
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[var(--color-accent-gold)] font-bold text-xs uppercase tracking-[0.25em] block mb-0.5">
                Cinematic Intelligence
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[var(--color-accent-silver)]/10 border border-[var(--color-accent-silver)]/20 text-[9px] font-bold text-[var(--color-accent-silver)] uppercase tracking-wider">
                v1.0.0
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight bg-gradient-to-r from-neutral-900 via-neutral-800 to-amber-700 dark:from-white dark:via-amber-100 dark:to-[var(--color-accent-gold)] bg-clip-text text-transparent font-display select-none">
              A U R A
            </h1>
            <p className="text-xs font-semibold text-[var(--color-accent-silver)] uppercase tracking-widest mt-1.5 flex items-center gap-1">
              <span>Ambient Weather & Editorial Headlines</span>
            </p>
          </div>

          {/* Settings & Mode Control panel */}
          <div className="flex items-center gap-3 z-20">
            <button 
              onClick={() => setShowGlobe(true)}
              className="p-2 md:px-4 md:py-2 flex items-center gap-2 rounded-xl bg-[var(--color-accent-silver)]/10 border border-[var(--color-accent-silver)]/20 hover:bg-[var(--color-accent-silver)]/20 transition-colors"
            >
              <GlobeIcon size={16} className="text-foreground" />
              <span className="hidden md:inline text-xs font-bold text-foreground uppercase tracking-widest">Global View</span>
            </button>
            <ApiSettingsModal onSave={handleSettingsSave} />
            <ModeToggle />
          </div>
        </header>

        {/* Asymmetric Bento Grid Section */}
        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Main Panel: Interactive News Feed */}
          <section
            ref={newsRef}
            className="lg:col-span-2 order-2 lg:order-1 flex flex-col gap-6"
            id="news-module"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold tracking-tight text-foreground font-display">
                World News Headlines
              </h2>
            </div>

            {newsLoading ? (
              <SkeletonLoader type="news" />
            ) : newsError && articles.length === 0 ? (
              <ErrorState
                type="rate_limit"
                message={newsError}
                onRetry={() => handleFetchNews(activeCategory)}
              />
            ) : (
              <NewsFeed
                articles={articles}
                isMock={isNewsMock}
                loading={newsLoading}
                activeCategory={activeCategory}
                onCategoryChange={handleCategoryChange}
              />
            )}
          </section>

          {/* Sidebar Panel: Live Weather Widget */}
          <section
            ref={weatherRef}
            className="order-1 lg:order-2 flex flex-col gap-6"
            id="weather-module"
          >
            <h2 className="text-xl font-bold tracking-tight text-foreground font-display">
              Regional Weather
            </h2>

            {weatherLoading ? (
              <SkeletonLoader type="weather" />
            ) : weatherError && !weather ? (
              <ErrorState
                type="city_not_found"
                message={weatherError}
                onRetry={() => handleFetchWeather("Paris")}
              />
            ) : (
              <WeatherCard
                weather={weather}
                isMock={isWeatherMock}
                loading={weatherLoading}
                onSearch={handleFetchWeather}
                onLocate={handleLocateMe}
              />
            )}
          </section>

        </main>
      </div>

      {/* Editorial Footer */}
      <footer className="max-w-7xl mx-auto w-full border-t border-black/5 dark:border-white/5 mt-16 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest z-10">
        <span>© 2026 AURA Dashboard. All rights reserved.</span>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-neutral-850 dark:hover:text-white transition-colors">Specifications</a>
          <a href="#" className="hover:text-neutral-850 dark:hover:text-white transition-colors">Privacy Charter</a>
        </div>
      </footer>

      {/* Full Screen Globe Overlay */}
      {showGlobe && <GlobeOverlay onClose={() => setShowGlobe(false)} />}

    </div>
  );
}
