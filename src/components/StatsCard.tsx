import React from 'react';
import { ClubOverview } from '../types';
import { Trophy, XCircle, Equal, ShieldCheck, Zap } from 'lucide-react';

interface StatsCardProps {
  stats: ClubOverview['stats'];
}

export const StatsCard: React.FC<StatsCardProps> = ({ stats }) => {
  return (
    <div className="bento-card p-5 md:p-6 flex flex-col justify-between h-full bg-gradient-to-b from-[#13141a] to-[#0e0f13] relative">
      
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="text-xs font-black tracking-[0.25em] text-red-500 uppercase">
          STATS OVERVIEW
        </div>
        <div className="flex items-center gap-1 bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 px-2 py-0.5 rounded-full text-[10px] font-bold">
          <ShieldCheck className="w-3 h-3" />
          <span>{stats.winRate}% WIN RATE</span>
        </div>
      </div>

      {/* Stats List Stack */}
      <div className="my-3 space-y-3">
        {/* Matches Played */}
        <div className="flex items-center justify-between py-1.5 border-b border-zinc-800/80">
          <div className="flex items-center gap-2.5 text-zinc-300">
            {/* Football pitch / goal net icon */}
            <div className="w-6 h-6 rounded flex items-center justify-center text-zinc-400">
              <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none stroke-2">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <line x1="12" y1="4" x2="12" y2="20" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Matches Played</span>
          </div>
          <span className="font-heading text-2xl font-black text-white">{stats.matchesPlayed}</span>
        </div>

        {/* Wins */}
        <div className="flex items-center justify-between py-1.5 border-b border-zinc-800/80">
          <div className="flex items-center gap-2.5 text-zinc-300">
            <div className="w-6 h-6 rounded flex items-center justify-center text-red-500">
              <Trophy className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Wins</span>
          </div>
          <span className="font-heading text-2xl font-black text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]">{stats.wins}</span>
        </div>

        {/* Losses */}
        <div className="flex items-center justify-between py-1.5 border-b border-zinc-800/80">
          <div className="flex items-center gap-2.5 text-zinc-300">
            <div className="w-6 h-6 rounded flex items-center justify-center text-zinc-500">
              <XCircle className="w-4 h-4 text-red-500/70" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Losses</span>
          </div>
          <span className="font-heading text-2xl font-black text-zinc-300">{stats.losses}</span>
        </div>

        {/* Draws */}
        <div className="flex items-center justify-between py-1.5">
          <div className="flex items-center gap-2.5 text-zinc-300">
            <div className="w-6 h-6 rounded flex items-center justify-center text-zinc-500">
              <Equal className="w-4 h-4 text-zinc-400" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Draws</span>
          </div>
          <span className="font-heading text-2xl font-black text-zinc-300">{stats.draws}</span>
        </div>
      </div>

      {/* Undefeated Form Bar */}
      <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between text-[10px] font-bold text-zinc-400">
        <span className="flex items-center gap-1 text-red-400 uppercase tracking-widest">
          <Zap className="w-3 h-3 text-red-500" />
          {stats.streak}
        </span>
        <span className="text-zinc-500">{stats.goalsScored} GF / {stats.goalsConceded} GA</span>
      </div>

    </div>
  );
};
