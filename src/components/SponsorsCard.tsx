import React from 'react';
import { Sponsor } from '../types';
import { SponsorLogo } from './SponsorLogo';
import { ArrowRight, ChevronRight, ExternalLink } from 'lucide-react';

interface SponsorsCardProps {
  sponsors: Sponsor[];
  onViewAll: () => void;
  onSelectSponsor?: (sponsor: Sponsor) => void;
}

export const SponsorsCard: React.FC<SponsorsCardProps> = ({
  sponsors,
  onViewAll,
  onSelectSponsor,
}) => {
  return (
    <div className="bento-card p-5 md:p-6 flex flex-col justify-between h-full bg-gradient-to-b from-[#14151b] to-[#0e0f13] relative">
      
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="text-xs font-black tracking-[0.25em] text-red-500 uppercase">
          SPONSORS
        </div>
        <button
          onClick={onViewAll}
          className="text-[11px] font-bold text-zinc-400 hover:text-white flex items-center gap-1 transition-colors cursor-pointer group/btn"
        >
          <span>VIEW ALL</span>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-500 group-hover/btn:text-red-400 group-hover/btn:translate-x-0.5 transition-all" />
        </button>
      </div>

      {/* Sponsors Grid (2 columns x 3 rows) matching reference */}
      <div className="my-3 grid grid-cols-2 gap-2.5">
        {sponsors.slice(0, 6).map((sponsor) => (
          <div
            key={sponsor.id}
            onClick={() => onSelectSponsor ? onSelectSponsor(sponsor) : onViewAll()}
            className="h-16 rounded-xl bg-zinc-900/60 border border-zinc-800/80 hover:border-red-500/50 hover:bg-zinc-800/80 flex items-center justify-center p-3 transition-all duration-200 cursor-pointer group/sp shadow-sm hover:shadow-[0_0_15px_rgba(225,29,72,0.15)]"
          >
            <SponsorLogo
              sponsor={sponsor.name}
              className="w-full max-h-8 text-zinc-300 group-hover/sp:text-white group-hover/sp:scale-105 transition-all duration-200"
            />
          </div>
        ))}
      </div>

      {/* Bottom Sub-text */}
      <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
        <span>Global Partners</span>
        <span className="text-red-500/80">Official Kit & Hydration</span>
      </div>

    </div>
  );
};
