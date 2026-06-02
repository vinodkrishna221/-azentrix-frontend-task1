"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Settings, X, Check, Key, HelpCircle } from "lucide-react";
import confetti from "canvas-confetti";

interface ApiSettingsModalProps {
  onSave?: () => void;
}

export default function ApiSettingsModal({ onSave }: ApiSettingsModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [weatherKey, setWeatherKey] = useState("");
  const [newsProvider, setNewsProvider] = useState("gnews");
  const [newsKey, setNewsKey] = useState("");
  const [savedStatus, setSavedStatus] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    // Safely load keys on client mount
    if (typeof window !== "undefined") {
      setWeatherKey(localStorage.getItem("weather_api_key") || "");
      setNewsProvider(localStorage.getItem("news_provider") || "gnews");
      setNewsKey(localStorage.getItem("news_api_key") || "");
    }
  }, [isOpen]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof window !== "undefined") {
      localStorage.setItem("weather_api_key", weatherKey.trim());
      localStorage.setItem("news_provider", newsProvider);
      localStorage.setItem("news_api_key", newsKey.trim());
      
      // Expire session storage so new keys fetch immediately
      sessionStorage.clear();
    }
    
    setSavedStatus(true);
    
    // Premium feedback: Confetti burst!
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 },
      colors: ["#b38f4d", "#7c92b5", "#ffffff"], // Gold, Slate Blue, Snow
    });

    setTimeout(() => {
      setSavedStatus(false);
      setIsOpen(false);
      if (onSave) onSave();
    }, 1200);
  };

  return (
    <>
      {/* Trigger Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-4 h-11 rounded-full border border-black/5 dark:border-white/5 bg-black/[0.02] dark:bg-white/[0.02] hover:bg-black/[0.05] dark:hover:bg-white/[0.05] text-neutral-700 dark:text-neutral-300 font-medium text-sm transition-colors cursor-pointer shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        id="api-settings-btn"
      >
        <Settings className="w-4 h-4" />
        <span>API Keys</span>
      </motion.button>

      {/* Modal Overlay rendered securely at document.body to avoid parent transforms */}
      {mounted && typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {isOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-md cursor-pointer"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 15 }}
              transition={{ type: "spring", stiffness: 120, damping: 14 }}
              className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-black/10 dark:border-white/10 bg-white/95 dark:bg-neutral-900/95 shadow-2xl p-6 md:p-8 backdrop-blur-xl text-neutral-800 dark:text-neutral-100 z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-6 w-8 h-8 rounded-full flex items-center justify-center border border-black/5 dark:border-white/5 hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer text-neutral-500 dark:text-neutral-400 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Header */}
              <div className="mb-6">
                <span className="text-[oklch(0.72_0.12_85)] dark:text-[oklch(0.72_0.12_85)] font-bold text-xs uppercase tracking-widest block mb-2">
                  Engine Configuration
                </span>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-neutral-900 dark:text-white font-display">
                  API Key Settings
                </h2>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-2">
                  Provide your personal API keys to activate real-time global weather and headlines directly in your browser.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSave} className="space-y-6">
                {/* Weather Key */}
                <div className="space-y-2">
                  <label className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    <span className="flex items-center gap-1.5">
                      <Key className="w-3.5 h-3.5" /> OpenWeatherMap Key
                    </span>
                    <a
                      href="https://home.openweathermap.org/api_keys"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[oklch(0.55_0.12_245)] hover:underline normal-case"
                    >
                      Get Free Key
                    </a>
                  </label>
                  <input
                    type="password"
                    value={weatherKey}
                    onChange={(e) => setWeatherKey(e.target.value)}
                    placeholder="Enter OpenWeatherMap API Key..."
                    className="w-full h-12 px-4 rounded-xl border border-black/10 dark:border-white/10 bg-black/[0.01] dark:bg-white/[0.01] text-sm text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 dark:placeholder-neutral-500 focus:outline-none focus:border-[oklch(0.72_0.12_85)] focus:ring-1 focus:ring-[oklch(0.72_0.12_85)] transition-all font-mono"
                  />
                </div>

                {/* News Provider Configuration */}
                <div className="space-y-4 pt-2 border-t border-black/5 dark:border-white/5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      News Headlines Engine
                    </span>
                  </div>

                  {/* Tabs */}
                  <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-black/5 dark:bg-white/5">
                    <button
                      type="button"
                      onClick={() => setNewsProvider("gnews")}
                      className={`h-9 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                        newsProvider === "gnews"
                          ? "bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white shadow-sm"
                          : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
                      }`}
                    >
                      GNews API (Recommended)
                    </button>
                    <button
                      type="button"
                      onClick={() => setNewsProvider("newsapi")}
                      className={`h-9 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                        newsProvider === "newsapi"
                          ? "bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white shadow-sm"
                          : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
                      }`}
                    >
                      NewsAPI.org
                    </button>
                  </div>

                  {/* News Key Input */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
                      <span className="flex items-center gap-1.5 font-semibold uppercase tracking-wider">
                        <Key className="w-3.5 h-3.5" /> {newsProvider === "gnews" ? "GNews Token" : "NewsAPI Key"}
                      </span>
                      <a
                        href={
                          newsProvider === "gnews"
                            ? "https://gnews.io/register"
                            : "https://newsapi.org/register"
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[oklch(0.55_0.12_245)] hover:underline"
                      >
                        Get {newsProvider === "gnews" ? "GNews" : "NewsAPI"} Free Key
                      </a>
                    </div>
                    <input
                      type="password"
                      value={newsKey}
                      onChange={(e) => setNewsKey(e.target.value)}
                      placeholder={`Enter ${newsProvider === "gnews" ? "GNews" : "NewsAPI"} Key...`}
                      className="w-full h-12 px-4 rounded-xl border border-black/10 dark:border-white/10 bg-black/[0.01] dark:bg-white/[0.01] text-sm text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 dark:placeholder-neutral-500 focus:outline-none focus:border-[oklch(0.72_0.12_85)] focus:ring-1 focus:ring-[oklch(0.72_0.12_85)] transition-all font-mono"
                    />
                  </div>
                </div>

                {/* Info Text */}
                <div className="flex items-start gap-2 p-3.5 rounded-xl border border-neutral-100 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-800/20 text-xs text-neutral-500 dark:text-neutral-400 leading-normal">
                  <HelpCircle className="w-4 h-4 text-neutral-400 dark:text-neutral-500 shrink-0 mt-0.5" />
                  <span>
                    Your keys are stored entirely locally on your machine. Leaving keys empty will automatically activate high-fidelity offline mock modes.
                  </span>
                </div>

                {/* Actions */}
                <div className="flex gap-3 justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="h-12 px-5 text-sm font-medium rounded-xl border border-black/5 dark:border-white/5 bg-black/[0.01] dark:bg-white/[0.01] hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer text-neutral-600 dark:text-neutral-300 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savedStatus}
                    className="h-12 px-6 text-sm font-semibold rounded-xl bg-neutral-900 dark:bg-white hover:bg-neutral-800 dark:hover:bg-neutral-100 text-white dark:text-neutral-900 flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-xl dark:shadow-neutral-950/20 dark:hover:shadow-neutral-950/40 transition-all duration-300 min-w-36"
                  >
                    {savedStatus ? (
                      <>
                        <Check className="w-4 h-4 text-[oklch(0.72_0.12_85)]" />
                        <span>Saved Successfully</span>
                      </>
                    ) : (
                      <span>Save Config</span>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>,
      document.body
    )}
  </>
);
}
