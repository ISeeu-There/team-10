import React, { useState, useEffect } from 'react';
import { Player } from '../types';
import { ClubBadge } from './ClubBadge';
import { X, Shield, ArrowRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SquadRosterModalProps {
  players: Player[];
  isOpen: boolean;
  onClose: () => void;
  onSelectPlayer: (player: Player, index: number) => void;
}

export const SquadRosterModal: React.FC<SquadRosterModalProps> = ({
  players,
  isOpen,
  onClose,
  onSelectPlayer,
}) => {
  const [filter, setFilter] = useState<'ALL' | 'FWD' | 'MID' | 'DEF' | 'GK'>('ALL');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredPlayers = filter === 'ALL'
    ? players
    : players.filter((p) => p.positionCategory === filter);

  return (
    <AnimatePresence>
      <div
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md cursor-pointer"
      >
        <motion.div
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-[#121319] border border-zinc-700/80 rounded-2xl p-6 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col cursor-default"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-zinc-900 border border-zinc-700 text-zinc-400 hover:text-white hover:border-red-500 transition-colors cursor-pointer z-20"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800 shrink-0">
            <div>
              <div className="text-[10px] font-black tracking-[0.25em] text-red-500 uppercase">
                FIRST TEAM ROSTER 2026
              </div>
              <h2 className="font-heading text-3xl font-black text-white">
                STREET TEAM SQUAD
              </h2>
            </div>

            {/* Position filter tabs */}
            <div className="flex items-center gap-1 bg-zinc-950 p-1 rounded-xl border border-zinc-800">
              {(['ALL', 'FWD', 'MID', 'DEF', 'GK'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                    filter === tab
                      ? 'bg-red-600 text-white shadow'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Roster Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6 overflow-y-auto pr-1">
            {filteredPlayers.map((player) => {
              const originalIndex = players.findIndex((p) => p.id === player.id);

              return (
                <div
                  key={player.id}
                  onClick={() => {
                    onSelectPlayer(player, originalIndex);
                    onClose();
                  }}
                  className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800/80 hover:border-red-500/60 hover:bg-zinc-800/80 transition-all cursor-pointer group flex flex-col justify-between"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-heading text-3xl font-black text-red-500">
                        #{player.number}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-zinc-950 text-white border border-zinc-700 text-xs font-black">
                        {player.position}
                      </span>
                    </div>
                    <span className="text-sm">{player.flag}</span>
                  </div>

                  <div className="my-3 flex items-center gap-3">
                    <div className="w-14 h-14 rounded-full overflow-hidden border border-zinc-700 shrink-0">
                      <img
                        src={player.avatar || player.image}
                        alt={player.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <div className="font-heading text-lg font-bold text-white group-hover:text-red-400 transition-colors leading-tight">
                        {player.name}
                      </div>
                      <div className="text-xs text-zinc-400 font-medium">{player.nationality}</div>
                      <div className="text-[10px] text-zinc-500 mt-0.5">Rating: {player.stats.rating}</div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400 group-hover:text-red-400 transition-colors">
                    <span className="font-bold">View Card</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
