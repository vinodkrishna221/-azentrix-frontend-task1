"use client";

import { motion } from "framer-motion";

interface SkeletonLoaderProps {
  type: "weather" | "news";
}

export default function SkeletonLoader({ type }: SkeletonLoaderProps) {
  if (type === "weather") {
    return (
      <div className="flex flex-col gap-6 p-6 rounded-3xl border border-black/5 dark:border-white/5 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md animate-pulse">
        {/* Top Header Row */}
        <div className="flex justify-between items-center">
          <div className="h-6 w-32 bg-black/10 dark:bg-white/5 rounded-lg" />
          <div className="h-5 w-16 bg-black/10 dark:bg-white/5 rounded-full" />
        </div>

        {/* Main Weather Display */}
        <div className="flex flex-col items-center py-4">
          <div className="w-24 h-24 rounded-full bg-black/10 dark:bg-white/5 mb-4" />
          <div className="h-12 w-28 bg-black/10 dark:bg-white/5 rounded-xl mb-2" />
          <div className="h-4 w-36 bg-black/10 dark:bg-white/5 rounded-lg" />
        </div>

        {/* Triple Micro Metrics */}
        <div className="grid grid-cols-3 gap-2 pt-4 border-t border-black/5 dark:border-white/5">
          <div className="flex flex-col items-center gap-1.5 p-2.5 rounded-2xl bg-black/[0.02] dark:bg-white/[0.01]">
            <div className="h-3 w-8 bg-black/10 dark:bg-white/5 rounded-md" />
            <div className="h-4 w-12 bg-black/10 dark:bg-white/5 rounded-md" />
            <div className="h-3 w-10 bg-black/10 dark:bg-white/5 rounded-md" />
          </div>
          <div className="flex flex-col items-center gap-1.5 p-2.5 rounded-2xl bg-black/[0.02] dark:bg-white/[0.01]">
            <div className="h-3 w-8 bg-black/10 dark:bg-white/5 rounded-md" />
            <div className="h-4 w-12 bg-black/10 dark:bg-white/5 rounded-md" />
            <div className="h-3 w-10 bg-black/10 dark:bg-white/5 rounded-md" />
          </div>
          <div className="flex flex-col items-center gap-1.5 p-2.5 rounded-2xl bg-black/[0.02] dark:bg-white/[0.01]">
            <div className="h-3 w-8 bg-black/10 dark:bg-white/5 rounded-md" />
            <div className="h-4 w-12 bg-black/10 dark:bg-white/5 rounded-md" />
            <div className="h-3 w-10 bg-black/10 dark:bg-white/5 rounded-md" />
          </div>
        </div>
      </div>
    );
  }

  // News Feed Grid Skeleton
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 animate-pulse">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="flex flex-col rounded-3xl border border-black/5 dark:border-white/5 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md overflow-hidden p-4"
        >
          {/* Card Image */}
          <div className="w-full aspect-[16/10] bg-black/10 dark:bg-white/5 rounded-2xl mb-4" />

          {/* Source and Time Row */}
          <div className="flex items-center justify-between mb-3">
            <div className="h-4 w-20 bg-black/10 dark:bg-white/5 rounded-md" />
            <div className="h-4 w-16 bg-black/10 dark:bg-white/5 rounded-md" />
          </div>

          {/* Title Lines */}
          <div className="space-y-2 mb-3">
            <div className="h-5 w-full bg-black/10 dark:bg-white/5 rounded-lg" />
            <div className="h-5 w-[85%] bg-black/10 dark:bg-white/5 rounded-lg" />
          </div>

          {/* Description Lines */}
          <div className="space-y-1.5 mt-auto">
            <div className="h-3.5 w-full bg-black/10 dark:bg-white/5 rounded-md" />
            <div className="h-3.5 w-[90%] bg-black/10 dark:bg-white/5 rounded-md" />
          </div>
        </div>
      ))}
    </div>
  );
}
