import React from 'react';
import { ClubOverview } from '../types';
import { ArrowRight, Mail, Phone, Instagram, Twitter, Youtube } from 'lucide-react';

interface TeamHeroProps {
  overview: ClubOverview;
  onMeetTeam: () => void;
}

export const TeamHero: React.FC<TeamHeroProps> = ({ overview, onMeetTeam }) => {
  return (
    <div className="bento-card p-6 md:p-7 flex flex-col justify-between h-full bg-gradient-to-br from-[#151720] via-[#101116] to-[#0c0d11] relative overflow-hidden group">
      
      {/* Background athletic red light burst */}
      <div className="absolute top-0 right-1/3 w-80 h-80 bg-red-600/15 blur-3xl pointer-events-none rounded-full"></div>
      <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-red-700/10 blur-2xl pointer-events-none rounded-full"></div>

      {/* Top Content: Title & Motto */}
      <div className="relative z-10">
        <div className="text-xs font-black tracking-[0.25em] text-red-500 uppercase flex items-center gap-2 mb-1">
          <span className="w-2 h-0.5 bg-red-500"></span>
          <span>OUR TEAM</span>
        </div>

        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-none">
          STREET TEAM
        </h1>

        <p className="mt-3 text-zinc-300 text-sm md:text-base font-normal max-w-sm leading-relaxed">
          "{overview.motto}"
        </p>

        {/* Action button: MEET THE TEAM → */}
        <div className="mt-5">
          <button
            onClick={onMeetTeam}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-500 text-white font-bold text-xs tracking-wider uppercase shadow-[0_0_20px_rgba(225,29,72,0.5)] hover:shadow-[0_0_28px_rgba(225,29,72,0.8)] transition-all duration-200 cursor-pointer group/btn"
          >
            <span>MEET THE TEAM</span>
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Center/Bottom: Dynamic Squad Composite Graphic */}
      <div className="relative mt-4 mb-2 h-44 md:h-52 w-full flex items-end justify-center pointer-events-none">
        {/* Squad players group photo overlay */}
        <div className="relative w-full h-full flex items-end justify-center">
          <div className="absolute inset-0 bg-gradient-to-t from-[#101116] via-transparent to-transparent z-10"></div>
          
          <img
            src="https://images.unsplash.com/photo-1526232761682-d26e03ac148e?q=80&w=1000&auto=format&fit=crop"
            alt="Street Team Squad"
            className="w-full h-full object-cover object-center rounded-xl opacity-90 group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />

          {/* Tactical squad pill */}
          <div className="absolute top-2 right-2 z-20 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full border border-zinc-700/80 text-[10px] font-bold tracking-wider text-zinc-300">
            SQUAD ROSTER • 2026
          </div>
        </div>
      </div>

      {/* Bottom Footer: Contact & Socials */}
      <div className="relative z-10 pt-4 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-400">
        
        {/* Contact info */}
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${overview.contact.email}`}
            className="flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-red-500" />
            <span className="font-medium">{overview.contact.email}</span>
          </a>
          <a
            href={`tel:${overview.contact.phone}`}
            className="flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-red-500" />
            <span className="font-medium">{overview.contact.phone}</span>
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-3">
          <a
            href={overview.contact.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="p-1 rounded hover:bg-zinc-800 text-zinc-400 hover:text-red-400 transition-colors"
          >
            <Instagram className="w-4 h-4" />
          </a>
          <a
            href={overview.contact.socials.twitter}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            className="p-1 rounded hover:bg-zinc-800 text-zinc-400 hover:text-red-400 transition-colors"
          >
            <Twitter className="w-4 h-4" />
          </a>
          <a
            href={overview.contact.socials.youtube}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="p-1 rounded hover:bg-zinc-800 text-zinc-400 hover:text-red-400 transition-colors"
          >
            <Youtube className="w-4 h-4" />
          </a>
        </div>

      </div>

    </div>
  );
};
