"use client";

import { motion } from "framer-motion";
import { AlertCircle, RotateCcw, CloudOff, Lock } from "lucide-react";

interface ErrorStateProps {
  type: "city_not_found" | "rate_limit" | "network_error" | "general";
  message?: string;
  onRetry?: () => void;
}

export default function ErrorState({ type, message, onRetry }: ErrorStateProps) {
  const getIcon = () => {
    switch (type) {
      case "city_not_found":
        return <CloudOff className="w-8 h-8 text-[oklch(0.72_0.12_85)]" />;
      case "rate_limit":
        return <Lock className="w-8 h-8 text-[oklch(0.55_0.12_245)]" />;
      case "network_error":
        return <AlertCircle className="w-8 h-8 text-rose-500" />;
      default:
        return <AlertCircle className="w-8 h-8 text-neutral-400" />;
    }
  };

  const getTitle = () => {
    switch (type) {
      case "city_not_found":
        return "City Not Found";
      case "rate_limit":
        return "API Rate Limit Exceeded";
      case "network_error":
        return "Connectivity Interrupted";
      default:
        return "Operational Exception";
    }
  };

  const getDefaultMessage = () => {
    switch (type) {
      case "city_not_found":
        return "We couldn't resolve the location name. Please verify the spelling or search for a major international metropolis.";
      case "rate_limit":
        return "The free tier limit has been exhausted. Swapping to offline curated backups, or configure a new API key in the settings.";
      case "network_error":
        return "Failed to establish a hand-shake with the remote servers. Please inspect your local web connection and try again.";
      default:
        return "An unexpected request anomaly has occurred inside our data services layer.";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="flex flex-col items-center justify-center text-center p-8 rounded-3xl border border-black/5 dark:border-white/5 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md max-w-sm mx-auto shadow-sm"
    >
      {/* Animated Circle Wrapper */}
      <motion.div
        className="w-16 h-16 rounded-full flex items-center justify-center bg-black/[0.03] dark:bg-white/[0.03] border border-black/5 dark:border-white/5 mb-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
      >
        {getIcon()}
      </motion.div>

      {/* Typography */}
      <h3 className="text-lg font-bold tracking-tight text-neutral-800 dark:text-neutral-100 font-display">
        {getTitle()}
      </h3>
      
      <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 leading-relaxed">
        {message || getDefaultMessage()}
      </p>

      {/* Action Button */}
      {onRetry && (
        <motion.button
          onClick={onRetry}
          className="mt-5 flex items-center gap-1.5 px-4 h-9 text-xs font-semibold rounded-full border border-black/10 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20 bg-white dark:bg-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-700/80 text-neutral-700 dark:text-neutral-200 cursor-pointer shadow-sm transition-all"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Retry Search</span>
        </motion.button>
      )}
    </motion.div>
  );
}
