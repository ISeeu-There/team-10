import React from 'react';
import { Match } from '../types';
import { ClubBadge } from './ClubBadge';
import { ArrowRight, Home, Plane, ChevronRight } from 'lucide-react';

interface ScheduleCardProps {
  schedule: Match[];
  onViewFullSchedule: () => void;
  onSelectMatch: (match: Match) => void;
}

export const ScheduleCard: React.FC<ScheduleCardProps> = ({
  schedule,
  onViewFullSchedule,
  onSelectMatch,
}) => {
  return (
    <div className="bento-card p-5 md:p-6 flex flex-col justify-between h-full bg-gradient-to-b from-[#14151b] to-[#0e0f13] relative">
      
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="text-xs font-black tracking-[0.25em] text-red-500 uppercase">
          SCHEDULE
        </div>
        <button
          onClick={onViewFullSchedule}
          className="text-[11px] font-bold text-zinc-400 hover:text-white flex items-center gap-1 transition-colors cursor-pointer group/btn"
        >
          <span>VIEW FULL SCHEDULE</span>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-500 group-hover/btn:text-red-400 group-hover/btn:translate-x-0.5 transition-all" />
        </button>
      </div>

      {/* Fixtures List */}
      <div className="my-3 space-y-2.5">
        {schedule.slice(0, 4).map((match) => {
          const opponent = match.isHome ? match.awayTeam : match.homeTeam;
          
          return (
            <div
              key={match.id}
              onClick={() => onSelectMatch(match)}
              className="flex items-center justify-between p-2 rounded-xl bg-zinc-900/50 hover:bg-zinc-800/80 border border-zinc-800/60 hover:border-zinc-700 transition-all cursor-pointer group/row"
            >
              {/* Left: Date Badge */}
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-lg bg-zinc-900 border border-zinc-700 flex flex-col items-center justify-center text-center shrink-0 group-hover/row:border-red-500/60 transition-colors">
                  <span className="text-[8px] font-black text-red-500 tracking-wider uppercase leading-none">
                    {match.formattedDate.split(' ')[0]}
                  </span>
                  <span className="font-heading text-sm font-bold text-white leading-none mt-0.5">
                    {match.formattedDate.split(' ')[1]}
                  </span>
                </div>

                {/* Opponent Crest & Name */}
                <div className="flex items-center gap-2.5">
                  <ClubBadge team={opponent.name} size="sm" className="w-7 h-7 shrink-0 group-hover/row:scale-110 transition-transform" />
                  <div>
                    <div className="font-heading text-sm md:text-base font-bold text-white tracking-wide group-hover/row:text-red-400 transition-colors leading-tight">
                      {opponent.name}
                    </div>
                    <div className="text-[10px] text-zinc-500 font-medium">
                      {match.competition}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Time, Stadium & Home/Away Badge */}
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <div className="text-xs font-bold text-zinc-200">{match.time}</div>
                  <div className="text-[10px] text-zinc-500 truncate max-w-[80px]">{match.stadium}</div>
                </div>

                {/* Home / Away Icon Badge */}
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                  match.isHome
                    ? 'bg-red-950/40 border-red-500/40 text-red-400'
                    : 'bg-zinc-800 border-zinc-700 text-zinc-400'
                }`}>
                  {match.isHome ? (
                    <Home className="w-3.5 h-3.5" />
                  ) : (
                    <Plane className="w-3.5 h-3.5" />
                  )}
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* Bottom Sub-actions */}
      <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-red-500"></span>
          Home: City Arena
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-zinc-600"></span>
          Away Fixtures
        </span>
      </div>

    </div>
  );
};
