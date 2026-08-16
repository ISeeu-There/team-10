import React from 'react';
import { TimelineEvent } from '../types';
import { Trophy, Award, Target, Flag } from 'lucide-react';

interface HistoryCardProps {
  events: TimelineEvent[];
}

export const HistoryCard: React.FC<HistoryCardProps> = ({ events }) => {
  const getIcon = (type: string, highlight?: boolean) => {
    switch (type) {
      case 'trophy':
        return <Trophy className={`w-3.5 h-3.5 ${highlight ? 'text-red-500' : 'text-zinc-400'}`} />;
      case 'cup':
        return <Award className="w-3.5 h-3.5 text-zinc-400" />;
      case 'star':
        return <Target className="w-3.5 h-3.5 text-zinc-400" />;
      default:
        return <Flag className="w-3.5 h-3.5 text-zinc-400" />;
    }
  };

  return (
    <div className="bento-card p-6 md:p-7 flex flex-col justify-between h-full bg-gradient-to-r from-[#121319] via-[#0f1015] to-[#0d0e12] relative overflow-hidden group">
      
      {/* Background Team Huddle Photo with atmospheric red polygon shard */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 md:w-5/12 pointer-events-none overflow-hidden opacity-35 group-hover:opacity-45 transition-opacity duration-300">
        <div className="absolute inset-0 bg-gradient-to-r from-[#121319] via-[#121319]/80 to-transparent z-10"></div>
        {/* Red accent geometric dynamic slash */}
        <div className="absolute top-2 left-6 w-16 h-48 bg-red-600/30 skew-x-[-30deg] z-10 blur-xl"></div>
        <img
          src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=800&auto=format&fit=crop"
          alt="Team Huddle History"
          className="w-full h-full object-cover object-center grayscale contrast-125 group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Top Header */}
      <div className="relative z-20">
        <div className="text-xs font-black tracking-[0.25em] text-red-500 uppercase">
          HISTORY
        </div>
      </div>

      {/* Vertical Timeline */}
      <div className="relative z-20 my-3 space-y-3.5 max-w-sm md:max-w-md">
        {events.map((event, idx) => (
          <div key={event.year} className="flex items-start gap-3 relative group/item">
            {/* Year */}
            <div className="font-heading text-lg font-bold text-zinc-300 w-12 shrink-0 pt-0.5 tracking-wider">
              {event.year}
            </div>

            {/* Timeline node & line */}
            <div className="relative flex flex-col items-center shrink-0 pt-1">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${event.highlight ? 'bg-red-950/80 border-red-500 shadow-[0_0_10px_rgba(225,29,72,0.6)]' : 'bg-zinc-900 border-zinc-700'}`}>
                {getIcon(event.icon, event.highlight)}
              </div>
              {idx < events.length - 1 && (
                <div className="w-px h-8 bg-zinc-800 my-1"></div>
              )}
            </div>

            {/* Content */}
            <div className="pt-0.5">
              <div className="font-heading text-base md:text-lg font-bold text-white tracking-wide leading-tight group-hover/item:text-red-400 transition-colors">
                {event.title}
              </div>
              <div className="text-xs text-zinc-400 font-normal mt-0.5 leading-snug">
                {event.subtitle}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Footer Note */}
      <div className="relative z-20 pt-2 border-t border-zinc-800/80 text-[10px] font-bold text-zinc-500 tracking-widest uppercase">
        ESTABLISHED 2021 • BROOKLYN ASPHALT CAGES
      </div>

    </div>
  );
};
