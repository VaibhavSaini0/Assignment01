'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Home, HelpCircle } from 'lucide-react';

const MotionLink = motion(Link);

export default function NotFound() {
  return (
    <div className="flex-1 min-h-[70vh] flex flex-col items-center justify-center px-6 py-12 select-none">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 16 }}
        className="max-w-md w-full p-8 rounded-3xl bg-zinc-900/40 border border-zinc-900 backdrop-blur-md relative overflow-hidden flex flex-col items-center text-center shadow-lg animate-fade-in"
      >

        <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-amber-500/5 blur-2xl pointer-events-none" />


        <div className="w-16 h-16 rounded-2xl bg-zinc-950 border border-zinc-850 flex items-center justify-center text-amber-500 mb-6 shadow-inner">
          <HelpCircle className="w-8 h-8" />
        </div>


        <span className="text-[10px] font-black uppercase tracking-widest text-amber-500 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full mb-4">
          Error Code: 404
        </span>


        <h2 className="text-xl md:text-2xl font-black text-white tracking-tight font-sans mb-3">
          Campus Sector Offline
        </h2>


        <p className="text-zinc-400 text-xs leading-relaxed font-sans font-medium mb-8 max-w-sm">
          The student engine was unable to resolve this route. The link may have expired, or this academic sector does not exist in this term.
        </p>


        <MotionLink
          href="/"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs tracking-wider uppercase transition-colors cursor-pointer outline-none border-none shadow-sm"
        >
          <Home className="w-4 h-4" />
          Return to Dashboard
        </MotionLink>
      </motion.div>
    </div>
  );
}
