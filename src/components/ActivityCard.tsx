'use client';

import React from 'react';
import { Activity, Flame, Clock } from 'lucide-react';

export default function ActivityCard() {

  const columns = 20;
  const rows = 7;
  const totalCells = columns * rows;


  const getCellLevel = (index: number) => {
    const pattern = [0, 1, 2, 0, 3, 0, 4, 1, 0, 2, 3, 1, 0, 0, 2, 4, 1, 0, 3, 2, 0, 1];
    return pattern[index % pattern.length];
  };

  const getLevelColor = (level: number) => {
    switch (level) {
      case 4:
        return 'bg-amber-500 border border-amber-400/20';
      case 3:
        return 'bg-amber-600 border border-amber-550/15';
      case 2:
        return 'bg-amber-700 border border-amber-650/10';
      case 1:
        return 'bg-amber-950/30 border border-amber-900/10';
      default:
        return 'bg-zinc-950 border border-zinc-900/30';
    }
  };

  const getHours = (level: number) => {
    switch (level) {
      case 4: return '4.5 hrs';
      case 3: return '3.0 hrs';
      case 2: return '1.5 hrs';
      case 1: return '45 mins';
      default: return '0 mins';
    }
  };

  return (
    <div className="p-6 h-full flex flex-col justify-between select-none">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-zinc-950 border border-zinc-900 flex items-center justify-center text-zinc-400 shrink-0">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white tracking-tight font-sans">
              Study Intensity
            </h3>
            <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mt-0.5">
              Daily contribution graph
            </p>
          </div>
        </div>


        <div className="flex gap-4">
          <div className="flex items-center gap-1.5 bg-zinc-950/40 border border-zinc-900 px-3 py-1.5 rounded-xl shadow-sm">
            <Clock className="w-3.5 h-3.5 text-zinc-500" />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-zinc-300 font-mono">34.8h</span>
              <span className="text-[8px] font-semibold text-zinc-500 uppercase tracking-widest leading-none">This Month</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 bg-zinc-950/40 border border-zinc-900 px-3 py-1.5 rounded-xl shadow-sm">
            <Flame className="w-3.5 h-3.5 text-amber-500" />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-zinc-300 font-mono">92%</span>
              <span className="text-[8px] font-semibold text-zinc-500 uppercase tracking-widest leading-none">Consistency</span>
            </div>
          </div>
        </div>
      </div>


      <div className="flex-1 flex items-center justify-center my-2 overflow-x-auto">
        <div className="flex gap-3">

          <div className="flex flex-col justify-between text-[9px] text-zinc-650 font-bold uppercase py-1 select-none pr-1">
            <span>M</span>
            <span>W</span>
            <span>F</span>
            <span>S</span>
          </div>


          <div className="grid grid-flow-col grid-rows-7 gap-1.5">
            {Array.from({ length: totalCells }).map((_, index) => {
              const level = getCellLevel(index);
              const colorClass = getLevelColor(level);
              const hours = getHours(level);

              return (
                <div key={index} className="relative group/cell">

                  <div
                    className={`w-3.5 h-3.5 rounded-[3px] transition-all duration-300 cursor-pointer hover:scale-125 hover:z-20 ${colorClass}`}
                  />


                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-1 bg-zinc-900 border border-zinc-850 text-[9px] font-bold text-zinc-300 rounded-md whitespace-nowrap opacity-0 pointer-events-none group-hover/cell:opacity-100 transition-opacity duration-200 shadow-xl z-30">
                    Day {index + 1}: <span className="text-amber-400">{hours}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>


      <div className="flex items-center justify-between text-[9px] text-zinc-500 font-bold uppercase tracking-wider mt-4">
        <span>Active days last 20 weeks</span>
        <div className="flex items-center gap-1 select-none">
          <span className="text-zinc-600 text-[8px] mr-1">Less</span>
          <div className="w-2.5 h-2.5 rounded-[2px] bg-zinc-950 border border-zinc-900/30" />
          <div className="w-2.5 h-2.5 rounded-[2px] bg-amber-950/30 border border-amber-900/10" />
          <div className="w-2.5 h-2.5 rounded-[2px] bg-amber-700 border border-amber-700/10" />
          <div className="w-2.5 h-2.5 rounded-[2px] bg-amber-600 border border-amber-600/10" />
          <div className="w-2.5 h-2.5 rounded-[2px] bg-amber-500 border border-amber-400/20" />
          <span className="text-zinc-600 text-[8px] ml-1">More</span>
        </div>
      </div>
    </div>
  );
}
