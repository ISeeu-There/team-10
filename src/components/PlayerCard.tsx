import React from 'react';
import { Player } from '../types';
import { MiniPitch } from './MiniPitch';
import { ClubBadge } from './ClubBadge';
import { ChevronLeft, ChevronRight, Sparkles, Award, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PlayerCardProps {
  players: Player[];
  activePlayerIndex: number;
  onNextPlayer: () => void;
  onPrevPlayer: () => void;
  onSelectPlayer: (player: Player) => void;
}

export const PlayerCard: React.FC<PlayerCardProps> = ({
  players,
  activePlayerIndex,
  onNextPlayer,
  onPrevPlayer,
  onSelectPlayer,
}) => {
  const player = players[activePlayerIndex];

  return (
    <div className="bento-card p-5 md:p-6 flex flex-col justify-between h-full bg-gradient-to-b from-[#13141a] to-[#0e0f13] relative group">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-red-600/10 blur-3xl pointer-events-none rounded-full"></div>
      
      {/* Top Header Row: Number, Position & Carousel Controls */}
      <div className="relative z-10 flex items-start justify-between">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="font-heading text-3xl md:text-4xl font-black text-red-500 tracking-tight drop-shadow-[0_0_12px_rgba(239,68,68,0.5)]">
              {player.number}
            </span>
            <span className="font-heading text-2xl md:text-3xl font-black text-white tracking-wide">
              {player.position}
            </span>
          </div>

          <div className="mt-1">
            <h2 className="font-heading text-xl md:text-2xl font-black tracking-wide text-white leading-tight">
              {player.name}
            </h2>
            <div className="flex items-center gap-1.5 mt-0.5 text-xs text-zinc-400 font-semibold tracking-wider uppercase">
              <span>{player.flag}</span>
              <span>{player.country}</span>
            </div>
          </div>
        </div>

        {/* Carousel arrows (< >) */}
        <div className="flex items-center gap-1.5 bg-zinc-900/90 border border-zinc-700/80 rounded-lg p-1 shadow-lg">
          <button
            onClick={onPrevPlayer}
            aria-label="Previous Player"
            className="p-1.5 rounded hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer active:scale-95"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="text-[11px] font-bold text-zinc-500 px-1">
            {activePlayerIndex + 1}/{players.length}
          </div>
          <button
            onClick={onNextPlayer}
            aria-label="Next Player"
            className="p-1.5 rounded hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer active:scale-95"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Mid Section: Player Hero Cutout & Mini Pitch */}
      <div className="relative my-4 flex items-center justify-between gap-2 min-h-[190px]">
        {/* Player Cutout / Athlete Image with motion transition */}
        <div className="relative flex-1 h-48 md:h-52 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={player.id}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.25 }}
              className="relative w-full h-full flex items-center justify-center"
            >
              {/* Backlit glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10"></div>
              
              <img
                src={player.image}
                alt={player.name}
                className="h-full max-w-full object-cover object-top rounded-xl border border-zinc-800/80 shadow-2xl group-hover:scale-[1.02] transition-transform duration-300"
                referrerPolicy="no-referrer"
              />

              {/* ST Jersey Badge overlay on the player photo */}
              <div className="absolute bottom-2 left-2 z-20 flex items-center gap-1.5 bg-black/80 backdrop-blur-md px-2 py-0.5 rounded-full border border-red-500/40">
                <ClubBadge team="STREET TEAM" size="sm" className="w-4 h-4" />
                <span className="text-[10px] font-black text-red-400">RATING {player.stats.rating}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Tactical Mini Football Pitch Graphic */}
        <div className="shrink-0 flex flex-col items-center">
          <MiniPitch player={player} />
        </div>
      </div>

      {/* Player Bio Metrics Grid */}
      <div className="relative z-10 pt-3 border-t border-zinc-800/80 grid grid-cols-3 gap-2 text-left">
        <div>
          <div className="text-[10px] font-bold tracking-wider text-zinc-500 uppercase">Age</div>
          <div className="text-sm font-black text-zinc-100">{player.age}</div>
        </div>
        <div>
          <div className="text-[10px] font-bold tracking-wider text-zinc-500 uppercase">Height</div>
          <div className="text-sm font-black text-zinc-100">{player.height}</div>
        </div>
        <div>
          <div className="text-[10px] font-bold tracking-wider text-zinc-500 uppercase">Nat</div>
          <div className="text-sm font-black text-zinc-100 truncate">{player.nationality}</div>
        </div>
      </div>

      {/* Career & Dossier Action */}
      <div className="mt-3 pt-2.5 border-t border-zinc-800/60 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="text-[10px] font-bold tracking-widest text-red-400 uppercase">Career</div>
          <div className="flex items-center gap-1.5">
            <ClubBadge team="STREET TEAM" size="sm" className="w-4 h-4" />
            <span className="text-xs font-semibold text-zinc-300">{player.careerPeriod}</span>
          </div>
        </div>

        <button
          onClick={() => onSelectPlayer(player)}
          className="text-[11px] font-bold text-red-400 hover:text-red-300 hover:underline flex items-center gap-1 transition-colors cursor-pointer"
        >
          <span>Dossier</span>
          <Zap className="w-3 h-3 text-red-500" />
        </button>
      </div>

    </div>
  );
};
