import React from 'react';
import { Match } from '../types';
import { ClubBadge } from './ClubBadge';
import { ArrowRight, ChevronRight, CheckCircle2 } from 'lucide-react';

interface ResultsCardProps {
  results: Match[];
  onViewAllResults: () => void;
  onSelectResult: (match: Match) => void;
}

export const ResultsCard: React.FC<ResultsCardProps> = ({
  results,
  onViewAllResults,
  onSelectResult,
}) => {
  return (
    <div className="bento-card p-5 md:p-6 flex flex-col justify-between w-full bg-gradient-to-r from-[#14151b] via-[#101116] to-[#0e0f13] relative">
      
      {/* Top Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-xs font-black tracking-[0.25em] text-red-500 uppercase">
            LATEST RESULTS
          </span>
        </div>
        <button
          onClick={onViewAllResults}
          className="text-[11px] font-bold text-zinc-400 hover:text-white flex items-center gap-1 transition-colors cursor-pointer group/btn"
        >
          <span>VIEW ALL RESULTS</span>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-500 group-hover/btn:text-red-400 group-hover/btn:translate-x-0.5 transition-all" />
        </button>
      </div>

      {/* Horizontal Match Result Items */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 overflow-x-auto pb-1">
        {results.map((match) => {
          const isWin = (match.homeTeam.isStreetTeam && (match.homeScore ?? 0) > (match.awayScore ?? 0)) ||
                        (match.awayTeam.isStreetTeam && (match.awayScore ?? 0) > (match.homeScore ?? 0));

          return (
            <div
              key={match.id}
              onClick={() => onSelectResult(match)}
              className="p-3 rounded-xl bg-zinc-900/60 hover:bg-zinc-800/80 border border-zinc-800/80 hover:border-zinc-700 transition-all cursor-pointer group/res flex flex-col justify-between"
            >
              {/* Date */}
              <div className="flex items-center justify-between text-[10px] text-zinc-400 font-bold uppercase tracking-wider mb-2">
                <span>{match.formattedDate}</span>
                <span className="w-4 h-4 rounded-full bg-emerald-950/80 border border-emerald-500/50 text-emerald-400 text-[9px] font-black flex items-center justify-center">
                  W
                </span>
              </div>

              {/* Match Scoreline */}
              <div className="flex items-center justify-between gap-1.5 my-1">
                {/* Home Team Badge */}
                <div className="flex flex-col items-center">
                  <ClubBadge team={match.homeTeam.name} size="sm" className="w-6 h-6 group-hover/res:scale-110 transition-transform" />
                </div>

                {/* Score */}
                <div className="font-heading text-xl md:text-2xl font-black text-white tracking-wider flex items-center gap-1.5 px-2 py-0.5 rounded bg-black/50 border border-zinc-800">
                  <span className={match.homeTeam.isStreetTeam ? 'text-red-500' : 'text-white'}>
                    {match.homeScore}
                  </span>
                  <span className="text-zinc-600 text-sm">–</span>
                  <span className={match.awayTeam.isStreetTeam ? 'text-red-500' : 'text-white'}>
                    {match.awayScore}
                  </span>
                </div>

                {/* Away Team Badge */}
                <div className="flex flex-col items-center">
                  <ClubBadge team={match.awayTeam.name} size="sm" className="w-6 h-6 group-hover/res:scale-110 transition-transform" />
                </div>
              </div>

              {/* Opponent Short Name & Top Scorers */}
              <div className="mt-2 text-center">
                <div className="text-[10px] font-bold text-zinc-400 truncate">
                  {match.homeTeam.isStreetTeam ? match.awayTeam.name : match.homeTeam.name}
                </div>
                {match.scorers && match.scorers.length > 0 && (
                  <div className="mt-1 pt-1 border-t border-zinc-800/60 text-[9px] text-zinc-400 truncate flex items-center justify-center gap-1 group-hover/res:text-zinc-200">
                    <span className="text-[9px]">⚽</span>
                    <span className="truncate font-semibold">
                      {match.scorers
                        .filter((s) =>
                          match.homeTeam.isStreetTeam
                            ? s.team === 'home'
                            : s.team === 'away'
                        )
                        .map((s) => s.player.replace(/['"].*?['"]\s*/, '').split(' ')[0])
                        .slice(0, 2)
                        .join(', ')}
                      {match.scorers.filter((s) =>
                        match.homeTeam.isStreetTeam
                          ? s.team === 'home'
                          : s.team === 'away'
                      ).length > 2 && ' +'}
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
