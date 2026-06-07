'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface BentoGridProps {
  children: React.ReactNode;
  className?: string;
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export function BentoGrid({ children, className = '' }: BentoGridProps) {
  return (
    <motion.main
      variants={container}
      initial="hidden"
      animate="show"
      className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-4 sm:p-6 ${className}`}
    >
      {children}
    </motion.main>
  );
}

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
}

const cardItem = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 15,
    },
  },
} as const;

export function BentoCard({ children, className = '' }: BentoCardProps) {
  return (
    <motion.article
      variants={cardItem}
      whileHover={{
        scale: 1.018,
        transition: {
          type: 'spring',
          stiffness: 300,
          damping: 20,
        },
      }}
      className={`relative rounded-3xl bg-zinc-900/40 border border-zinc-900 overflow-hidden transition-all duration-300 shadow-sm hover:border-amber-500/30 ${className}`}
    >

      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </motion.article>
  );
}
