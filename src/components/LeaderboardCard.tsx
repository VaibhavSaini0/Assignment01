'use client';

import React from 'react';
import { Trophy, Award, TrendingUp } from 'lucide-react';

interface LeaderboardUser {
  rank: number;
  name: string;
  xp: number;
  avatar: string;
  isCurrentUser?: boolean;
}

const LEADERBOARD_DATA: LeaderboardUser[] = [
  { rank: 1, name: 'Chloe Vance', xp: 2840, avatar: 'CV' },
  { rank: 2, name: 'Dan Higgins', xp: 2610, avatar: 'DH' },
  { rank: 3, name: 'Alex Mercer (You)', xp: 2450, avatar: 'AM', isCurrentUser: true },
  { rank: 4, name: 'Emma Watson', xp: 2190, avatar: 'EW' },
];

export default function LeaderboardCard() {
  return (
    <div className="p-6 h-full flex flex-col justify-between select-none">
      {/* Header Info */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-zinc-950 border border-zinc-900 flex items-center justify-center text-zinc-400 shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white tracking-tight font-sans">
              Scholar Rankings
            </h3>
            <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mt-0.5">
              Weekly class standings
            </p>
          </div>
        </div>

        {/* Level Trend indicator */}
        <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-2 py-1 rounded-lg">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>+3 Ranks</span>
        </div>
      </div>

      {/* Leaderboard list */}
      <div className="flex-1 flex flex-col justify-center space-y-2 py-2">
        {LEADERBOARD_DATA.map((user) => (
          <div
            key={user.rank}
            className={`flex items-center justify-between px-3 py-2 rounded-xl border transition-all duration-300 ${user.isCurrentUser
                ? 'bg-zinc-800/40 border-zinc-700 shadow-sm'
                : 'bg-zinc-950/20 border-zinc-900/40 hover:border-zinc-800/80'
              }`}
          >
            {/* Left side: Rank & Avatar & Name */}
            <div className="flex items-center gap-3">
              <span className={`w-4 text-[11px] font-black text-center font-mono ${user.rank === 1 ? 'text-amber-500' : user.rank === 2 ? 'text-zinc-400' : user.rank === 3 ? 'text-amber-600' : 'text-zinc-500'
                }`}>
                #{user.rank}
              </span>
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-black border ${user.isCurrentUser
                  ? 'bg-amber-600 border-amber-500 text-white'
                  : 'bg-zinc-900 border-zinc-880 text-zinc-400'
                }`}>
                {user.avatar}
              </div>
              <span className={`text-xs font-bold font-sans ${user.isCurrentUser ? 'text-white' : 'text-zinc-300'
                }`}>
                {user.name}
              </span>
            </div>

            {/* Right side: XP */}
            <div className="flex items-center gap-1 shrink-0 font-mono text-[11px] font-black text-zinc-300">
              <span>{user.xp}</span>
              <span className="text-[8px] font-semibold text-zinc-600 uppercase tracking-widest leading-none mt-0.5">XP</span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer info */}
      <div className="flex items-center justify-between text-[9px] text-zinc-500 font-bold uppercase tracking-wider mt-4">
        <span className="flex items-center gap-1">
          <Award className="w-3 h-3 text-zinc-500" />
          Next Reward: 2,500 XP
        </span>
        <span className="text-amber-500 hover:underline cursor-pointer">View League</span>
      </div>
    </div>
  );
}
