import React, { useState, useEffect } from 'react';
import { Match } from '../types';
import { ClubBadge } from './ClubBadge';
import { X, MapPin, Calendar, Clock, ShieldCheck, Ticket, Users, Check, Flame, Target } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MatchDetailsModalProps {
  match: Match | null;
  onClose: () => void;
}

export const MatchDetailsModal: React.FC<MatchDetailsModalProps> = ({ match, onClose }) => {
  const [ticketQuantity, setTicketQuantity] = useState(2);
  const [ticketType, setTicketType] = useState<'standard' | 'vip'>('standard');
  const [ticketBooked, setTicketBooked] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (match) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [match, onClose]);

  if (!match) return null;

  const isNextMatch = match.status === 'upcoming';
  const price = ticketType === 'standard' ? 25 : 65;
  const totalPrice = price * ticketQuantity;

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

          {/* Header */}
          <div className="text-center pb-4 border-b border-zinc-800">
            <span className="text-[10px] font-black tracking-[0.25em] text-red-500 uppercase">
              {match.competition}
            </span>
            <h2 className="font-heading text-2xl md:text-3xl font-black text-white mt-1">
              MATCHDAY DOSSIER
            </h2>
          </div>

          {/* Confrontation Banner */}
          <div className="my-6 p-6 rounded-2xl bg-gradient-to-r from-[#171822] via-[#101116] to-[#171822] border border-zinc-800 flex flex-col">
            <div className="flex items-center justify-around">
              <div className="flex flex-col items-center text-center">
                <ClubBadge team={match.homeTeam.name} size="lg" className="drop-shadow-[0_0_15px_rgba(225,29,72,0.4)]" />
                <span className="font-heading text-lg font-black text-white mt-2">{match.homeTeam.name}</span>
                <span className="text-[10px] text-zinc-500 font-bold uppercase">HOME</span>
              </div>

              <div className="text-center">
                {match.status === 'finished' ? (
                  <div className="font-heading text-4xl font-black text-white tracking-widest px-4 py-1 rounded bg-black/60 border border-zinc-800">
                    <span className={match.homeTeam.isStreetTeam ? 'text-red-500' : 'text-white'}>{match.homeScore}</span>
                    <span className="text-zinc-600 mx-2">–</span>
                    <span className={match.awayTeam.isStreetTeam ? 'text-red-500' : 'text-white'}>{match.awayScore}</span>
                  </div>
                ) : (
                  <div className="font-heading text-3xl font-black text-red-500 italic">
                    VS
                  </div>
                )}
                <span className="text-[10px] text-zinc-400 font-semibold block mt-1">{match.time}</span>
              </div>

              <div className="flex flex-col items-center text-center">
                <ClubBadge team={match.awayTeam.name} size="lg" className="drop-shadow-[0_0_15px_rgba(249,115,22,0.4)]" />
                <span className="font-heading text-lg font-black text-white mt-2">{match.awayTeam.name}</span>
                <span className="text-[10px] text-zinc-500 font-bold uppercase">AWAY</span>
              </div>
            </div>

            {/* Goal Scorers in Confrontation Banner (for finished matches) */}
            {match.status === 'finished' && match.scorers && match.scorers.length > 0 && (
              <div className="mt-5 pt-4 border-t border-zinc-800/80 grid grid-cols-2 gap-4 text-xs">
                {/* Home Scorers List */}
                <div className="space-y-1.5 pr-2">
                  <div className="text-[10px] font-black uppercase text-zinc-500 tracking-wider mb-1 flex items-center gap-1">
                    <span>⚽</span>
                    <span>Goals ({match.scorers.filter(s => s.team === 'home').length})</span>
                  </div>
                  {match.scorers.filter(s => s.team === 'home').length > 0 ? (
                    match.scorers
                      .filter((s) => s.team === 'home')
                      .map((scorer, i) => (
                        <div key={i} className="flex items-center justify-between gap-2 text-zinc-200">
                          <span className="font-bold truncate">
                            {scorer.player}
                            {scorer.isPenalty && <span className="text-zinc-400 text-[10px] ml-1">(P)</span>}
                          </span>
                          <span className="text-[11px] font-black text-red-400 shrink-0 bg-red-950/40 px-1.5 py-0.5 rounded border border-red-800/40">
                            {scorer.minute}
                          </span>
                        </div>
                      ))
                  ) : (
                    <span className="text-[11px] text-zinc-600 italic">No goals</span>
                  )}
                </div>

                {/* Away Scorers List */}
                <div className="space-y-1.5 pl-2 border-l border-zinc-800/60">
                  <div className="text-[10px] font-black uppercase text-zinc-500 tracking-wider mb-1 flex items-center gap-1">
                    <span>⚽</span>
                    <span>Goals ({match.scorers.filter(s => s.team === 'away').length})</span>
                  </div>
                  {match.scorers.filter(s => s.team === 'away').length > 0 ? (
                    match.scorers
                      .filter((s) => s.team === 'away')
                      .map((scorer, i) => (
                        <div key={i} className="flex items-center justify-between gap-2 text-zinc-200">
                          <span className="font-bold truncate">
                            {scorer.player}
                            {scorer.isPenalty && <span className="text-zinc-400 text-[10px] ml-1">(P)</span>}
                          </span>
                          <span className="text-[11px] font-black text-orange-400 shrink-0 bg-orange-950/40 px-1.5 py-0.5 rounded border border-orange-800/40">
                            {scorer.minute}
                          </span>
                        </div>
                      ))
                  ) : (
                    <span className="text-[11px] text-zinc-600 italic">No goals</span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Match Key Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center gap-3">
              <Calendar className="w-5 h-5 text-red-500" />
              <div>
                <div className="text-[10px] text-zinc-500 font-bold uppercase">Date & Time</div>
                <div className="text-xs font-bold text-white">{match.formattedDate}</div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center gap-3">
              <MapPin className="w-5 h-5 text-red-500" />
              <div>
                <div className="text-[10px] text-zinc-500 font-bold uppercase">Venue</div>
                <div className="text-xs font-bold text-white">{match.stadium}, {match.city}</div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-red-500" />
              <div>
                <div className="text-[10px] text-zinc-500 font-bold uppercase">Referee & Pitch</div>
                <div className="text-xs font-bold text-white">{match.referee || 'Elite Official'}</div>
              </div>
            </div>
          </div>

          {/* Match Goals & Events (for finished matches) */}
          {match.status === 'finished' && match.scorers && match.scorers.length > 0 && (
            <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-black uppercase text-red-500 tracking-wider flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5" />
                  <span>Match Goals & Assists Timeline</span>
                </span>
                <span className="text-[10px] text-zinc-400 font-bold px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800">
                  {match.scorers.length} Total Goals
                </span>
              </div>

              <div className="space-y-2">
                {match.scorers.map((scorer, idx) => {
                  const isHome = scorer.team === 'home';
                  const teamName = isHome ? match.homeTeam.name : match.awayTeam.name;
                  const isStreet = (isHome && match.homeTeam.isStreetTeam) || (!isHome && match.awayTeam.isStreetTeam);

                  return (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-950/70 border border-zinc-800/80 hover:border-zinc-700 transition-colors text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-9 text-center font-black py-0.5 rounded text-[11px] border shrink-0 ${
                            isStreet
                              ? 'bg-red-950/80 border-red-500/60 text-red-400 font-mono'
                              : 'bg-zinc-900 border-zinc-700 text-zinc-300 font-mono'
                          }`}
                        >
                          {scorer.minute}
                        </span>
                        <div>
                          <div className="font-bold text-white flex items-center gap-1.5">
                            <span>{scorer.player}</span>
                            {scorer.isPenalty && (
                              <span className="text-[9px] font-black text-amber-400 bg-amber-950/60 px-1 py-0.2 rounded border border-amber-800/60">
                                PENALTY
                              </span>
                            )}
                          </div>
                          {scorer.assist && (
                            <div className="text-[10px] text-zinc-400 font-medium">
                              Assist: {scorer.assist}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-[11px] font-bold shrink-0">
                        <span className={isStreet ? 'text-red-400' : 'text-zinc-400'}>
                          {teamName}
                        </span>
                        <span className="text-xs">⚽</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Match Analysis / Highlights */}
          {match.highlights && (
            <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800 mb-6 text-xs text-zinc-300 leading-relaxed">
              <span className="font-bold text-red-400 uppercase tracking-wider">
                {match.status === 'finished' ? 'Match Summary: ' : 'Preview Breakdown: '}
              </span>
              {match.highlights}
            </div>
          )}

          {/* Ticket Booking / Pass Generator Section (If Upcoming) */}
          {isNextMatch && (
            <div className="p-5 rounded-2xl bg-zinc-900/80 border border-red-500/40 relative overflow-hidden">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Ticket className="w-4 h-4 text-red-500" />
                  <span className="text-xs font-black text-white uppercase tracking-wider">Official Match Pass</span>
                </div>
                <span className="text-xs font-bold text-red-400">Limited Capacity</span>
              </div>

              {!ticketBooked ? (
                <div>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <button
                      onClick={() => setTicketType('standard')}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        ticketType === 'standard'
                          ? 'bg-red-950/40 border-red-500 text-white'
                          : 'bg-zinc-950 border-zinc-800 text-zinc-400'
                      }`}
                    >
                      <div className="text-xs font-black uppercase">Standard Bleachers</div>
                      <div className="font-heading text-xl font-black text-white mt-1">DA25</div>
                    </button>

                    <button
                      onClick={() => setTicketType('vip')}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        ticketType === 'vip'
                          ? 'bg-red-950/40 border-red-500 text-white'
                          : 'bg-zinc-950 border-zinc-800 text-zinc-400'
                      }`}
                    >
                      <div className="text-xs font-black uppercase">VIP Cage-Side</div>
                      <div className="font-heading text-xl font-black text-red-500 mt-1">DA65</div>
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-zinc-400 font-bold">Qty:</span>
                      <div className="flex items-center bg-zinc-950 rounded-lg border border-zinc-800">
                        <button
                          onClick={() => setTicketQuantity(Math.max(1, ticketQuantity - 1))}
                          className="px-2.5 py-1 text-sm font-bold text-zinc-400 hover:text-white"
                        >
                          -
                        </button>
                        <span className="px-2 text-xs font-black text-white">{ticketQuantity}</span>
                        <button
                          onClick={() => setTicketQuantity(ticketQuantity + 1)}
                          className="px-2.5 py-1 text-sm font-bold text-zinc-400 hover:text-white"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() => setTicketBooked(true)}
                      className="px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-500 text-white font-bold text-xs tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(225,29,72,0.5)] cursor-pointer"
                    >
                      Book Pass (DA{totalPrice})
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-center space-y-2">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5" />
                  </div>
                  <div className="font-heading text-lg font-black text-white">MATCH PASS CONFIRMED!</div>
                  <div className="text-xs text-zinc-300">
                    {ticketQuantity}x {ticketType.toUpperCase()} Tickets registered under Street Arena Guestlist.
                  </div>
                </div>
              )}
            </div>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
