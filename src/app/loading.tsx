import React from 'react';
import { GraduationCap } from 'lucide-react';

export default function Loading() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-[70vh] select-none">
      <div className="relative flex flex-col items-center gap-4">

        <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-amber-500 animate-pulse relative z-10">
          <GraduationCap className="w-8 h-8" />
        </div>


        <span className="text-xs font-semibold text-zinc-500 tracking-widest uppercase animate-pulse mt-2 z-10 font-sans">
          Initializing Dashboard...
        </span>
      </div>
    </div>
  );
}
