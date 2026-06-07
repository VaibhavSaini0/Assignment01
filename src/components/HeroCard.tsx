'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Play, Trophy, Calendar } from 'lucide-react';

export default function HeroCard() {
  const userName = 'Alex';
  const streakCount = 7;
  const weekDays = [
    { day: 'M', completed: true },
    { day: 'T', completed: true },
    { day: 'W', completed: true },
    { day: 'T', completed: true },
    { day: 'F', completed: true },
    { day: 'S', completed: true },
    { day: 'S', completed: false },
  ];

  return (
    <section className="flex flex-col lg:flex-row items-stretch justify-between p-5 sm:p-8 gap-6 md:gap-8 h-full bg-zinc-900/10">

      <div className="flex-1 flex flex-col justify-between space-y-6">
        <div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-800 border border-zinc-700 text-xs font-semibold text-zinc-300 mb-4 select-none">
            <Trophy className="w-3.5 h-3.5 text-amber-500" />
            <span>Top 5% of class this week</span>
          </div>


          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-sans">
            Welcome back, <span className="text-amber-500">{userName}</span>!
          </h1>


          <p className="text-zinc-400 text-sm mt-3 leading-relaxed max-w-xl font-sans font-medium">
            You're on a roll. Continue where you left off in your React Patterns course and maintain your learning momentum today.
          </p>
        </div>


        <div className="flex flex-wrap gap-4 items-center">
          <button className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs tracking-wider uppercase transition-colors duration-250 cursor-pointer outline-none border-none shadow-sm">
            <Play className="w-4 h-4 fill-white" />
            Resume Course
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-750 text-xs font-semibold tracking-wider uppercase transition-colors duration-200 cursor-pointer outline-none">
            <Calendar className="w-4 h-4" />
            View Schedule
          </button>
        </div>
      </div>


      <div className="flex flex-col justify-center items-center lg:items-end w-full lg:w-auto shrink-0 select-none">
        <div className="w-full lg:w-72 p-4 sm:p-6 rounded-2xl bg-zinc-950 border border-zinc-900 flex flex-col items-center shadow-sm">

          <div className="relative mb-3">
            <div className="w-14 h-14 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500">
              <Flame className="w-7 h-7 fill-orange-500/10" />
            </div>
          </div>


          <span className="text-xl font-extrabold text-white tracking-tight">
            {streakCount} Day Streak!
          </span>
          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mt-0.5">
            Daily Learning Goal Met
          </span>


          <div className="flex justify-between w-full mt-6 gap-1 sm:gap-2">
            {weekDays.map((dayObj, i) => (
              <div key={i} className="flex flex-col items-center gap-1 sm:gap-1.5 flex-1">
                <span className="text-[9px] text-zinc-500 font-bold uppercase">{dayObj.day}</span>
                <div
                  className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center transition-all duration-300 border ${
                    dayObj.completed
                      ? 'bg-amber-950/40 border-amber-850/80 text-amber-400 shadow-sm'
                      : 'bg-zinc-900 border-zinc-850 text-zinc-700'
                  }`}
                >
                  {dayObj.completed ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 12, delay: i * 0.04 }}
                      className="w-1.5 h-1.5 rounded-full bg-amber-500"
                    />
                  ) : (
                    <span className="text-[9px] font-bold opacity-30">•</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
