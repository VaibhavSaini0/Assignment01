'use client';

import React from 'react';
import { GraduationCap } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-20 w-full border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md select-none">
      <div className="flex items-center justify-between px-6 md:px-8 py-4 md:py-5">

        <div>

          <div className="flex items-center gap-2.5 md:hidden">
            <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-amber-600 shrink-0 shadow-lg shadow-amber-900/20">
              <GraduationCap className="w-4.5 h-4.5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-white text-xs tracking-wider uppercase font-sans">
                Nexus<span className="text-amber-500">Edu</span>
              </span>
              <span className="text-[8px] text-zinc-500 font-bold tracking-wider uppercase">
                Student Engine
              </span>
            </div>
          </div>


          <div className="hidden md:block">
            <span className="text-zinc-500 font-bold uppercase tracking-widest text-[9px] block">
              Academic Term
            </span>
            <span className="text-white text-xs font-bold font-sans">
              Summer Semester 2026
            </span>
          </div>
        </div>


        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/60 border border-zinc-850 text-[10px] font-bold text-zinc-400 backdrop-blur-sm shadow-inner">
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </div>
            <span className="hidden sm:inline">Student OS Engine Online</span>
            <span className="inline sm:hidden">OS Online</span>
          </div>
        </div>
      </div>
    </header>
  );
}
