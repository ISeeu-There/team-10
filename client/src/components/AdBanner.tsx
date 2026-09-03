import React from 'react';
import { ClubBadge } from './ClubBadge';
import { SponsorLogo } from './SponsorLogo';
import { Sparkles, ArrowRight, LayoutDashboard, User, LogOut } from 'lucide-react';

interface AdBannerProps {
  onOpenPartners?: () => void;
  onOpenMerch?: () => void;
  onOpenDashboard?: () => void;
  onOpenLogin?: () => void;
  onOpenSignup?: () => void;
  currentUser?: { name: string; email: string } | null;
  onLogout?: () => void;
}

export const AdBanner: React.FC<AdBannerProps> = ({ 
  onOpenPartners, 
  onOpenMerch, 
  onOpenDashboard,
  onOpenLogin,
  onOpenSignup,
  currentUser,
  onLogout
}) => {
  return (
    <div className="w-full relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0d0e12] via-[#14161d] to-[#0d0e12] border border-zinc-800/80 shadow-2xl">
      {/* Background athletic red light streaks */}
      <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-600/20 via-transparent to-transparent"></div>
      <div className="absolute top-0 right-1/4 w-96 h-full bg-gradient-to-l from-red-600/15 to-transparent skew-x-[-25deg] pointer-events-none"></div>

      <div className="relative z-10 px-4 py-3 md:px-6 md:py-3.5 flex flex-col lg:flex-row items-center justify-between gap-4">
        
        {/* Left: Club Brand Crest & Name */}
        <div className="flex items-center gap-3 shrink-0">
          <ClubBadge team="STREET TEAM" size="md" className="hover:scale-105 transition-transform" />
          <div className="flex flex-col">
            <span className="font-heading text-lg md:text-xl font-bold tracking-wider text-white leading-none">
              STREET TEAM
            </span>
            <span className="text-[10px] md:text-xs tracking-[0.25em] text-zinc-400 font-semibold uppercase">
              Football Club
            </span>
          </div>
        </div>

        {/* Center: Hero Slogan & Gear Highlight */}
        <div 
          onClick={onOpenMerch}
          className="flex flex-col md:flex-row items-center gap-3 lg:gap-6 cursor-pointer group py-1 px-3 rounded-xl hover:bg-white/[0.03] transition-colors"
        >
          {/* Main Slogan */}
          <div className="text-center md:text-left">
            <div className="font-heading text-xl md:text-2xl lg:text-3xl font-black tracking-wide leading-tight flex items-center gap-2">
              <span className="text-white">PLAY. TRAIN. WIN.</span>
              <span className="text-red-500 drop-shadow-[0_0_12px_rgba(239,68,68,0.6)]">TOGETHER.</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-2 text-[10px] md:text-xs text-zinc-400 font-medium uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
              <span>Official Gear of Street Team</span>
              <span className="text-red-400 group-hover:translate-x-1 transition-transform inline-flex items-center">
                <ArrowRight className="w-3 h-3 ml-0.5" />
              </span>
            </div>
          </div>

          {/* Mini Merch Visual Preview */}
          <div className="hidden sm:flex items-center -space-x-3 group-hover:scale-105 transition-transform">
            <div className="w-9 h-9 rounded-full bg-zinc-900 border border-red-500/40 overflow-hidden shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=200&auto=format&fit=crop" 
                alt="ST Hoodie" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="w-9 h-9 rounded-full bg-zinc-900 border border-zinc-700 overflow-hidden shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=200&auto=format&fit=crop" 
                alt="ST Flask" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="w-9 h-9 rounded-full bg-zinc-900 border border-zinc-700 overflow-hidden shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=200&auto=format&fit=crop" 
                alt="ST Cap" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        {/* Right: Partner Logos + CTAs */}
        <div className="flex items-center gap-3 md:gap-4 shrink-0 flex-wrap justify-end">
          <div className="hidden xl:flex items-center gap-3 px-2 text-zinc-300">
            <SponsorLogo sponsor="emirates" className="h-6 hover:scale-105 transition-transform" />
            <div className="h-4 w-px bg-zinc-800"></div>
            <SponsorLogo sponsor="adidas" className="w-9 h-6 text-zinc-300 hover:text-white transition-colors" />
            <div className="h-4 w-px bg-zinc-800"></div>
            <SponsorLogo sponsor="gatorade" className="w-7 h-6 hover:scale-105 transition-transform" />
            <div className="h-4 w-px bg-zinc-800"></div>
            <SponsorLogo sponsor="bodyarmor" className="h-5 hover:scale-105 transition-transform" />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={onOpenPartners}
              className="px-3 py-1.5 rounded-full border border-red-500/60 bg-red-950/40 hover:bg-red-600 hover:text-white hover:border-red-500 text-red-400 text-[11px] font-bold tracking-wider uppercase transition-all duration-200 shadow-[0_0_15px_-3px_rgba(225,29,72,0.3)] hover:shadow-[0_0_20px_rgba(225,29,72,0.6)] cursor-pointer"
            >
              Partners
            </button>

            {onOpenDashboard && (
              <button
                onClick={onOpenDashboard}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-zinc-700 bg-zinc-900/90 hover:bg-zinc-800 hover:border-red-500/80 hover:text-white text-zinc-300 text-[11px] font-bold tracking-wider uppercase transition-all duration-200 shadow-md cursor-pointer group active:scale-95"
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-red-400 group-hover:scale-110 transition-transform" />
                <span>Dashboard</span>
              </button>
            )}

            {/* Auth Buttons */}
            {currentUser ? (
              <div className="flex items-center gap-2 pl-1 border-l border-zinc-800">
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/40 border border-red-500/40 text-xs font-semibold text-white">
                  <User className="w-3 h-3 text-red-400" />
                  <span className="max-w-[100px] truncate">{currentUser.name}</span>
                </div>
                {onLogout && (
                  <button
                    onClick={onLogout}
                    title="Log Out"
                    className="p-1.5 rounded-full bg-zinc-900 border border-zinc-700 hover:border-red-500 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-1.5 pl-1 border-l border-zinc-800">
                <button
                  onClick={onOpenLogin}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-zinc-700 bg-zinc-900/90 hover:bg-zinc-800 hover:border-red-500/80 hover:text-white text-zinc-300 text-[11px] font-bold tracking-wider uppercase transition-all duration-200 shadow-md cursor-pointer group active:scale-95"
                >
                  <User className="w-3.5 h-3.5 text-zinc-400 group-hover:text-red-400 transition-colors" />
                  <span>Log In</span>
                </button>

                <button
                  onClick={onOpenSignup}
                  className="px-3.5 py-1.5 rounded-full bg-red-600 hover:bg-red-500 text-white text-[11px] font-bold tracking-wider uppercase transition-all duration-200 shadow-[0_0_15px_-3px_rgba(225,29,72,0.4)] hover:shadow-[0_0_20px_rgba(225,29,72,0.6)] cursor-pointer active:scale-95"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
