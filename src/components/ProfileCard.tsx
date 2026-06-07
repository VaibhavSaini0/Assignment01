'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Target, Award } from 'lucide-react';

export default function ProfileCard() {
  const goalHours = 15;
  const completedHours = 11.2;
  const progressPercent = Math.round((completedHours / goalHours) * 100);

  // Circular progress calculations
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  return (
    <div className="p-6 h-full flex flex-col justify-between select-none">
      {/* Profile Header */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="w-12 h-12 rounded-full border border-zinc-800 bg-zinc-900 flex items-center justify-center font-bold text-sm tracking-widest text-zinc-300 relative z-10 font-mono shadow-sm">
            AM
          </div>
          <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-zinc-950 z-20 shadow-sm" />
        </div>
        <div>
          <h2 className="text-sm font-bold text-white tracking-tight leading-none">
            Alex Mercer
          </h2>
          <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider mt-1.5 inline-flex items-center gap-1">
            <Award className="w-3 h-3 text-amber-500" />
            Rank: Elite Scholar
          </span>
        </div>
      </div>

      {/* Goal Tracker */}
      <div className="flex items-center gap-4 bg-zinc-950/40 border border-zinc-900 p-4 rounded-2xl my-4">
        {/* SVG Circular Progress */}
        <div className="relative w-16 h-16 shrink-0">
          <svg className="w-full h-full -rotate-90">
            {/* Trail */}
            <circle
              cx="32"
              cy="32"
              r={radius}
              className="stroke-zinc-800"
              strokeWidth="4"
              fill="transparent"
            />
            {/* Value */}
            <motion.circle
              cx="32"
              cy="32"
              r={radius}
              className="stroke-amber-600"
              strokeWidth="4"
              fill="transparent"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.4 }}
            />
          </svg>
          {/* Center percentage */}
          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-white font-mono">
            {progressPercent}%
          </div>
        </div>

        {/* Goal text info */}
        <div className="flex-1 flex flex-col justify-center">
          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider flex items-center gap-1">
            <Target className="w-3.5 h-3.5 text-zinc-500" />
            Weekly Target
          </span>
          <span className="text-sm font-extrabold text-white tracking-tight mt-0.5 font-mono">
            {completedHours}h <span className="text-zinc-600 font-normal text-xs">/ {goalHours}h</span>
          </span>
          <span className="text-[9px] text-zinc-500 mt-1 leading-none">
            3.8 hrs left to hit target
          </span>
        </div>
      </div>

      {/* Mini Streak Alert */}
      <div className="text-[9px] text-zinc-500 font-semibold uppercase tracking-wider flex items-center gap-1.5 leading-none">
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        <span>Live sync completed</span>
      </div>
    </div>
  );
}
