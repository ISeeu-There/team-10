import React, { useState, useEffect } from 'react';
import { Match } from '../types';
import { ClubBadge } from './ClubBadge';
import { MapPin, ArrowRight, Clock, Ticket } from 'lucide-react';

interface NextMatchProps {
  match: Match;
  onViewDetails: () => void;
  onGetTickets?: () => void;
}

export const NextMatch: React.FC<NextMatchProps> = ({ match, onViewDetails, onGetTickets }) => {
  // Live Countdown state
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 36,
    seconds: 45,
  });

  useEffect(() => {
    // Target date in future
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 2);
    targetDate.setHours(targetDate.getHours() + 14);
    targetDate.setMinutes(targetDate.getMinutes() + 36);

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate.getTime() - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDigit = (num: number) => String(num).padStart(2, '0');

  return (
    <div className="bento-card p-5 md:p-6 flex flex-col justify-between h-full bg-gradient-to-b from-[#161821] via-[#101217] to-[#0d0e12] relative group">
      
      {/* Background Stadium Floodlight Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-red-600/15 blur-3xl pointer-events-none rounded-full"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-zinc-800/20 via-transparent to-transparent pointer-events-none"></div>

      {/* Top Header */}
      <div className="relative z-10 text-center">
        <div className="text-xs font-black tracking-[0.25em] text-red-500 uppercase">
          NEXT MATCH
        </div>
        <div className="text-xs font-bold text-zinc-300 mt-1 tracking-wider">
          {match.formattedDate}
        </div>
      </div>

      {/* Center Match Confrontation: STREET TEAM vs RED TIGERS */}
      <div className="relative z-10 my-4 flex items-center justify-around gap-2">
        {/* Home: Street Team */}
        <div className="flex flex-col items-center text-center group/team cursor-pointer">
          <ClubBadge team={match.homeTeam.name} size="lg" className="hover:scale-110 transition-transform drop-shadow-[0_0_15px_rgba(225,29,72,0.4)]" />
          <span className="font-heading text-sm md:text-base font-black text-white mt-2 tracking-wide">
            {match.homeTeam.name}
          </span>
          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">HOME</span>
        </div>

        {/* VS Divider */}
        <div className="flex flex-col items-center">
          <span className="font-heading text-2xl md:text-3xl font-black text-zinc-400/80 italic tracking-wider">
            VS
          </span>
        </div>

        {/* Away: Opponent (Red Tigers) */}
        <div className="flex flex-col items-center text-center group/team cursor-pointer">
          <ClubBadge team={match.awayTeam.name} size="lg" className="hover:scale-110 transition-transform drop-shadow-[0_0_15px_rgba(249,115,22,0.4)]" />
          <span className="font-heading text-sm md:text-base font-black text-white mt-2 tracking-wide">
            {match.awayTeam.name}
          </span>
          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">AWAY</span>
        </div>
      </div>

      {/* Stadium Locator */}
      <div className="relative z-10 flex items-center justify-center gap-1.5 text-xs text-zinc-400 font-semibold tracking-wider uppercase mb-3">
        <MapPin className="w-3.5 h-3.5 text-red-500" />
        <span>{match.stadium}, {match.city}</span>
      </div>

      {/* Live Countdown Clock */}
      <div className="relative z-10 grid grid-cols-4 gap-2 bg-black/60 backdrop-blur-md p-2.5 rounded-xl border border-zinc-800/80 text-center">
        <div>
          <div className="font-heading text-2xl md:text-3xl font-black text-red-500 leading-none">
            {formatDigit(timeLeft.days)}
          </div>
          <div className="text-[9px] font-bold text-zinc-500 tracking-wider uppercase mt-1">Days</div>
        </div>
        <div>
          <div className="font-heading text-2xl md:text-3xl font-black text-red-500 leading-none">
            {formatDigit(timeLeft.hours)}
          </div>
          <div className="text-[9px] font-bold text-zinc-500 tracking-wider uppercase mt-1">Hrs</div>
        </div>
        <div>
          <div className="font-heading text-2xl md:text-3xl font-black text-red-500 leading-none">
            {formatDigit(timeLeft.minutes)}
          </div>
          <div className="text-[9px] font-bold text-zinc-500 tracking-wider uppercase mt-1">Mins</div>
        </div>
        <div>
          <div className="font-heading text-2xl md:text-3xl font-black text-red-500 leading-none animate-pulse">
            {formatDigit(timeLeft.seconds)}
          </div>
          <div className="text-[9px] font-bold text-zinc-500 tracking-wider uppercase mt-1">Secs</div>
        </div>
      </div>

      {/* CTA Button: VIEW MATCH DETAILS → */}
      <div className="relative z-10 mt-3 flex items-center gap-2">
        <button
          onClick={onViewDetails}
          className="flex-1 py-2.5 px-4 rounded-xl bg-zinc-900/90 hover:bg-red-600 border border-zinc-700/80 hover:border-red-500 text-white font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all duration-200 shadow-md hover:shadow-[0_0_20px_rgba(225,29,72,0.5)] cursor-pointer group/btn"
        >
          <span>VIEW MATCH DETAILS</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
        </button>

        {onGetTickets && (
          <button
            onClick={onGetTickets}
            title="Book Tickets"
            className="p-2.5 rounded-xl bg-red-600/20 border border-red-500/50 hover:bg-red-600 text-red-400 hover:text-white transition-colors cursor-pointer"
          >
            <Ticket className="w-4 h-4" />
          </button>
        )}
      </div>

    </div>
  );
};
