"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Calendar, HelpCircle, Newspaper, Sparkles, Bookmark } from "lucide-react";
import { NewsArticle } from "@/lib/mockData";
import { playClick, playSuccess } from "@/lib/audio";

interface NewsFeedProps {
  articles: NewsArticle[];
  isMock: boolean;
  loading: boolean;
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const CATEGORIES = ["General", "Tech", "Business", "Science", "Health", "Sports", "Saved"];

export default function NewsFeed({
  articles,
  isMock,
  loading,
  activeCategory,
  onCategoryChange,
}: NewsFeedProps) {
  const [hoveredCardIndex, setHoveredCardIndex] = useState<number | null>(null);
  const [visibleCount, setVisibleCount] = useState(6);
  const [savedUrls, setSavedUrls] = useState<Set<string>>(new Set());

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("saved_articles") || "[]");
    setSavedUrls(new Set(saved.map((a: any) => a.url)));
  }, [activeCategory]);

  const handleCategoryClick = (cat: string) => {
    playClick();
    setVisibleCount(6); // reset pagination
    onCategoryChange(cat);
  };

  const toggleBookmark = (e: React.MouseEvent, article: NewsArticle) => {
    e.preventDefault();
    e.stopPropagation();
    
    const saved = JSON.parse(localStorage.getItem("saved_articles") || "[]");
    const isSaved = savedUrls.has(article.url);
    
    let newSaved;
    if (isSaved) {
      newSaved = saved.filter((a: any) => a.url !== article.url);
      playClick();
    } else {
      newSaved = [...saved, article];
      playSuccess();
    }
    
    localStorage.setItem("saved_articles", JSON.stringify(newSaved));
    setSavedUrls(new Set(newSaved.map((a: any) => a.url)));
    
    // If currently viewing "Saved" tab, we should also trigger an update
    if (activeCategory === "Saved" && isSaved) {
      onCategoryChange("Saved"); // refresh
    }
  };

  const formatDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch (e) {
      return "June 2, 2026";
    }
  };

  const visibleArticles = articles.slice(0, visibleCount);

  return (
    <div className="flex flex-col gap-6">
      {/* Category Tabs Block */}
      <div className="relative border-b border-black/5 dark:border-white/5 pb-4">
        {/* Scrollable Container on Mobile */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth pr-6">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory.toLowerCase() === cat.toLowerCase();
            return (
              <button
                key={cat}
                onClick={() => handleCategoryClick(cat)}
                className={`relative px-4 h-10 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors duration-300 cursor-pointer shrink-0 z-10 ${
                  isActive
                    ? "text-amber-900 dark:text-[var(--color-accent-gold)]"
                    : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
                }`}
              >
                {/* Active Tab Spring Slide Background */}
                {isActive && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-amber-600/20 dark:from-[var(--color-accent-gold)]/10 dark:to-[var(--color-accent-gold)]/20 border border-amber-500/20 dark:border-[var(--color-accent-gold)]/30 rounded-full -z-10 shadow-[inset_0_1px_2px_rgba(255,255,255,0.05),0_0_8px_rgba(212,175,55,0.1)]"
                    transition={{ type: "spring", stiffness: 120, damping: 14 }}
                  />
                )}
                <span>{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* News Banner for Offline Mock Data */}
      {isMock && !loading && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 p-3.5 rounded-2xl border border-[var(--color-accent-gold)]/20 bg-[var(--color-accent-gold)]/[0.03] text-xs text-neutral-650 dark:text-neutral-300"
        >
          <Sparkles className="w-4 h-4 text-[var(--color-accent-gold)] shrink-0 animate-pulse" />
          <span>
            API key-less execution detected for {activeCategory} news. Showcasing curated luxury mock headlines.
          </span>
        </motion.div>
      )}

      {/* Articles Grid Panel */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <AnimatePresence mode="wait">
          {!loading &&
            visibleArticles.map((article, index) => (
              <motion.article
                key={article.url + index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{
                  type: "spring",
                  stiffness: 120,
                  damping: 14,
                  delay: index * 0.05,
                }}
                onMouseEnter={() => setHoveredCardIndex(index)}
                onMouseLeave={() => setHoveredCardIndex(null)}
                className="group relative flex flex-col rounded-[2rem] border border-black/5 dark:border-white/5 bg-white/70 dark:bg-neutral-950/20 hover:bg-white/90 dark:hover:bg-neutral-950/50 p-4 backdrop-blur-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] dark:shadow-sm dark:hover:shadow-xl transition-all duration-500 overflow-hidden min-h-[380px] h-full"
              >
                {/* 1. Custom Card Hover Beam Sweep Effect */}
                <AnimatePresence>
                  {hoveredCardIndex === index && (
                    <motion.div
                      className="absolute inset-0 pointer-events-none z-20"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      {/* Sweeping white light streak */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent dark:via-white/10 w-[200%] -skew-x-12"
                        initial={{ x: "-100%" }}
                        animate={{ x: "100%" }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                      />
                      {/* Subtly dynamic gold border glow */}
                      <div className="absolute inset-0 border border-[var(--color-accent-gold)]/30 rounded-[2rem]" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Article Image Card */}
                <div className="relative w-full aspect-[16/10] bg-neutral-100 dark:bg-neutral-800 rounded-2xl mb-4 overflow-hidden shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => {
                      // Fallback broken image graphic
                      (e.target as HTMLImageElement).src =
                        "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=600";
                    }}
                  />
                  {/* Category overlay label */}
                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/45 backdrop-blur-md text-[9px] font-bold text-white uppercase tracking-widest border border-white/5">
                    {activeCategory}
                  </span>
                  
                  {/* Bookmark Button */}
                  <button
                    onClick={(e) => toggleBookmark(e, article)}
                    className="absolute top-3 right-3 p-2 rounded-full bg-black/40 backdrop-blur-md hover:bg-black/60 border border-white/10 transition-colors z-30"
                  >
                    <Bookmark
                      className={`w-4 h-4 transition-colors ${
                        savedUrls.has(article.url)
                          ? "fill-[var(--color-accent-gold)] text-[var(--color-accent-gold)]"
                          : "text-white"
                      }`}
                    />
                  </button>
                </div>

                {/* Metadata Row */}
                <div className="flex items-center justify-between text-[10px] font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest mb-2.5">
                  <span className="flex items-center gap-1 font-bold text-neutral-500 dark:text-neutral-400">
                    <Newspaper className="w-3.5 h-3.5 text-[var(--color-accent-gold)] shrink-0" />
                    <span>{article.source}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 shrink-0" />
                    <span>{formatDate(article.publishedAt)}</span>
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base font-bold leading-snug text-neutral-850 dark:text-neutral-100 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors duration-300 font-display">
                  {article.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2.5 line-clamp-3 leading-relaxed">
                  {article.description}
                </p>

                {/* Read More link */}
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto pt-4 flex items-center gap-1 text-[10px] font-bold text-[var(--color-accent-silver)] hover:text-[var(--color-accent-gold)] dark:hover:text-white uppercase tracking-widest transition-colors w-fit group/link"
                >
                  <span>Explore Coverage</span>
                  <ExternalLink className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </a>
              </motion.article>
            ))}
        </AnimatePresence>
      </div>

      {/* Pagination Load More Button */}
      {articles.length > visibleCount && !loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex justify-center mt-6"
        >
          <motion.button
            onClick={() => setVisibleCount((prev) => prev + 6)}
            className="flex items-center gap-2 px-6 h-12 rounded-full border border-black/10 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md text-xs font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-300 cursor-pointer shadow-sm hover:shadow-md transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Load More Articles</span>
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
