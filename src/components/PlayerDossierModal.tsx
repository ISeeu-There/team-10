import React, { useEffect } from 'react';
import { Player } from '../types';
import { MiniPitch } from './MiniPitch';
import { ClubBadge } from './ClubBadge';
import { X, Trophy, Activity, Zap, Shield, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PlayerDossierModalProps {
  player: Player | null;
  onClose: () => void;
}

export const PlayerDossierModal: React.FC<PlayerDossierModalProps> = ({ player, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (player) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [player, onClose]);

  if (!player) return null;

  return (
    <AnimatePresence>
      <div
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md cursor-pointer"
      >
        <motion.div
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-[#121319] border border-zinc-700/80 rounded-2xl p-6 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto cursor-default"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-zinc-900 border border-zinc-700 text-zinc-400 hover:text-white hover:border-red-500 transition-colors cursor-pointer z-20"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Top Header */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
            <div className="flex items-center gap-3">
              <span className="font-heading text-4xl md:text-5xl font-black text-red-500 drop-shadow-[0_0_12px_rgba(239,68,68,0.6)]">
                #{player.number}
              </span>
              <div>
                <h2 className="font-heading text-2xl md:text-3xl font-black text-white leading-none">
                  {player.fullName}
                </h2>
                <div className="flex items-center gap-2 mt-1 text-xs text-zinc-400 font-bold uppercase tracking-wider">
                  <span className="px-2 py-0.5 rounded bg-red-950/60 text-red-400 border border-red-500/40">
                    {player.position}
                  </span>
                  <span>{player.flag} {player.country}</span>
                  <span>•</span>
                  <span>{player.nationality}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-zinc-900/90 px-3 py-1.5 rounded-xl border border-zinc-800">
              <ClubBadge team="STREET TEAM" size="sm" />
              <div className="text-right">
                <div className="text-[10px] text-zinc-500 font-bold uppercase">Club Status</div>
                <div className="text-xs font-black text-red-400">ACTIVE SQUAD</div>
              </div>
            </div>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
            {/* Player Visual & Pitch */}
            <div className="space-y-4">
              <div className="relative h-56 rounded-xl overflow-hidden border border-zinc-800 bg-gradient-to-t from-black to-zinc-900 flex items-center justify-center">
                <img
                  src={player.image}
                  alt={player.name}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-2 left-2 bg-black/80 px-2.5 py-1 rounded-lg border border-red-500/40 text-xs font-black text-white">
                  RATING {player.stats.rating} / 10
                </div>
              </div>

              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80">
                <div className="text-xs font-black text-zinc-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-red-500" />
                  <span>Signature Move</span>
                </div>
                <div className="text-sm font-bold text-white">
                  {player.signatureMove}
                </div>
              </div>
            </div>

            {/* In-depth stats & Tactical Map */}
            <div className="space-y-4">
              {/* Tactical Zone */}
              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 flex items-center justify-between">
                <div>
                  <div className="text-xs font-black text-zinc-400 uppercase tracking-wider mb-1">
                    Tactical Heatmap
                  </div>
                  <div className="text-xs text-zinc-300">
                    Primary zone: <span className="text-red-400 font-bold uppercase">{player.position} Flank</span>
                  </div>
                </div>
                <MiniPitch player={player} className="scale-90" />
              </div>

              {/* Performance Metrics */}
              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-3">
                <div className="text-xs font-black text-zinc-400 uppercase tracking-wider">
                  Season 2025/2026 Statistics
                </div>

                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-2 rounded-lg bg-black/50 border border-zinc-800">
                    <div className="text-[10px] text-zinc-500 font-bold uppercase">Matches</div>
                    <div className="text-lg font-black text-white">{player.stats.matches}</div>
                  </div>
                  <div className="p-2 rounded-lg bg-black/50 border border-zinc-800">
                    <div className="text-[10px] text-zinc-500 font-bold uppercase">Goals</div>
                    <div className="text-lg font-black text-red-500">{player.stats.goals}</div>
                  </div>
                  <div className="p-2 rounded-lg bg-black/50 border border-zinc-800">
                    <div className="text-[10px] text-zinc-500 font-bold uppercase">Assists</div>
                    <div className="text-lg font-black text-white">{player.stats.assists}</div>
                  </div>
                </div>

                {/* Attribute Bars */}
                <div className="space-y-2 pt-2">
                  <div>
                    <div className="flex justify-between text-xs font-bold text-zinc-400 mb-1">
                      <span>Sprint Speed</span>
                      <span className="text-white">{player.stats.speed}</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                      <div className="h-full bg-red-500 rounded-full" style={{ width: `${player.stats.speed}%` }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold text-zinc-400 mb-1">
                      <span>Dribbling & Agility</span>
                      <span className="text-white">{player.stats.dribbling}</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                      <div className="h-full bg-red-500 rounded-full" style={{ width: `${player.stats.dribbling}%` }}></div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Bio text */}
          <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800 text-xs text-zinc-300 leading-relaxed">
            <span className="font-bold text-white uppercase tracking-wider">Scouting Report: </span>
            {player.bio}
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
