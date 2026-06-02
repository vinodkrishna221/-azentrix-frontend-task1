'use client';

import React from 'react';
import { motion } from 'framer-motion';

const AuraHero = () => {
  // Staggered motion variants
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    show: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-8 sm:p-20 perspective-[1000px]">
      <motion.div 
        variants={containerVars}
        initial="hidden"
        animate="show"
        className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 gap-12 z-10"
      >
        {/* Main Value Proposition */}
        <motion.div variants={itemVars} className="md:col-span-12 text-center space-y-8 mb-12">
          <h1 className="font-display text-6xl md:text-8xl tracking-tighter leading-[1.1]">
            Weightless <br />
            <span className="text-[var(--color-accent-gold)] italic">Intelligence.</span>
          </h1>
          <p className="font-sans text-lg md:text-2xl opacity-70 max-w-2xl mx-auto font-light">
            An ultra-luxury editorial interface designed with Antigravity spatial mechanics.
          </p>
        </motion.div>

        {/* Aura Cards */}
        <motion.div variants={itemVars} className="md:col-span-6 aura-card p-12 border border-foreground/5 rounded-[32px]">
          <h3 className="font-display text-2xl mb-4">Deep Cinematic Dark</h3>
          <p className="opacity-60 leading-relaxed font-light">
            Suspend your content in pure negative space. No flat backgrounds, only a breathing aura that reacts to spatial intent.
          </p>
        </motion.div>

        <motion.div variants={itemVars} className="md:col-span-6 aura-card p-12 border border-[var(--color-accent-gold)]/20 rounded-[32px]">
          <h3 className="font-display text-2xl mb-4 text-[var(--color-accent-gold)]">Luminous Engagement</h3>
          <p className="opacity-60 leading-relaxed font-light">
            Generous spacing and soft radial gradients create a $100M-grade SaaS feel, keeping the focus entirely on typography.
          </p>
        </motion.div>
      </motion.div>
      
      {/* Theme Toggle Button (For demonstration) */}
      <motion.button 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        onClick={() => document.documentElement.classList.toggle('dark')}
        className="absolute top-8 right-8 px-6 py-3 rounded-full border border-foreground/10 hover:border-foreground/30 transition-colors font-sans text-sm tracking-wide z-20 cursor-pointer"
      >
        Toggle Theme
      </motion.button>
    </div>
  );
};

export default AuraHero;
