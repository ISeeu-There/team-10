import React from 'react';
import { ArrowRight, ShoppingBag, Flame, Sparkles } from 'lucide-react';

interface MerchCardProps {
  onShopNow: () => void;
}

export const MerchCard: React.FC<MerchCardProps> = ({ onShopNow }) => {
  return (
    <div className="bento-card p-6 md:p-7 flex flex-col md:flex-row items-center justify-between gap-6 w-full bg-gradient-to-r from-[#171822] via-[#12131a] to-[#0c0d12] relative overflow-hidden group">
      
      {/* Background Red Smoke and Ember Glow */}
      <div className="absolute -left-10 top-1/2 -translate-y-1/2 w-64 h-64 bg-red-600/20 blur-3xl pointer-events-none rounded-full"></div>
      <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-700/15 via-transparent to-transparent pointer-events-none"></div>

      {/* Watermark brand text on the right side */}
      <div className="absolute right-2 top-1/2 -translate-y-1/2 font-heading text-6xl md:text-8xl font-black text-zinc-900/60 select-none pointer-events-none tracking-widest rotate-90 md:rotate-0">
        STREET TEAM
      </div>

      {/* Left Content */}
      <div className="relative z-10 flex-1">
        <div className="flex items-center gap-2 mb-1">
          <Flame className="w-3.5 h-3.5 text-red-500 animate-pulse" />
          <span className="text-xs font-black tracking-[0.25em] text-red-500 uppercase">
            NEW DROP
          </span>
        </div>

        <h2 className="font-heading text-3xl md:text-5xl font-black tracking-tight text-white leading-none">
          STREET TEAM
        </h2>

        <div className="font-heading text-lg md:text-xl font-bold tracking-widest text-zinc-400 mt-1">
          COLLECTION 2026
        </div>

        <p className="text-xs md:text-sm text-zinc-400 mt-2 max-w-sm leading-relaxed">
          Engineered for concrete pitches and midnight street sessions. Premium heavyweight apparel & match equipment.
        </p>

        {/* CTA Button */}
        <div className="mt-5">
          <button
            onClick={onShopNow}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-red-600 hover:bg-red-500 text-white font-bold text-xs tracking-wider uppercase shadow-[0_0_25px_rgba(225,29,72,0.6)] hover:shadow-[0_0_35px_rgba(225,29,72,0.9)] transition-all duration-200 cursor-pointer group/btn"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>SHOP NOW</span>
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Right Content: Gear Visual Lineup (Jersey, Hoodie, Cap, Ball, Bottle) */}
      <div className="relative z-10 flex items-center justify-center gap-3 shrink-0">
        {/* Pro Water Flask */}
        <div 
          onClick={onShopNow}
          className="w-16 h-28 md:w-20 md:h-36 rounded-xl bg-zinc-900/80 border border-red-500/30 overflow-hidden shadow-xl hover:scale-105 transition-transform cursor-pointer relative group/item"
        >
          <img
            src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=300&auto=format&fit=crop"
            alt="ST Hydro Flask"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-1">
            <span className="text-[9px] font-bold text-white tracking-wider">FLASK</span>
          </div>
        </div>

        {/* Tech Hoodie (Centerpiece) */}
        <div 
          onClick={onShopNow}
          className="w-24 h-36 md:w-32 md:h-44 rounded-2xl bg-zinc-900 border border-red-500/50 overflow-hidden shadow-2xl hover:scale-105 transition-transform cursor-pointer relative group/item"
        >
          <img
            src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=400&auto=format&fit=crop"
            alt="ST Tech Hoodie"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-2">
            <span className="text-[10px] font-black text-red-400 uppercase leading-none">HOODIE</span>
            <span className="text-xs font-black text-white">DA110</span>
          </div>
        </div>

        {/* Snapback Cap & Pro Match Ball Stack */}
        <div className="flex flex-col gap-2">
          {/* Cap */}
          <div 
            onClick={onShopNow}
            className="w-16 h-14 md:w-20 md:h-18 rounded-xl bg-zinc-900/80 border border-zinc-700/80 overflow-hidden shadow-lg hover:scale-105 transition-transform cursor-pointer relative"
          >
            <img
              src="https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=300&auto=format&fit=crop"
              alt="ST Snapback"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-1 left-1 text-[8px] font-bold text-white bg-black/60 px-1 rounded">CAP</div>
          </div>

          {/* Match Ball */}
          <div 
            onClick={onShopNow}
            className="w-16 h-14 md:w-20 md:h-18 rounded-xl bg-zinc-900/80 border border-zinc-700/80 overflow-hidden shadow-lg hover:scale-105 transition-transform cursor-pointer relative"
          >
            <img
              src="https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?q=80&w=300&auto=format&fit=crop"
              alt="ST Match Ball"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-1 left-1 text-[8px] font-bold text-white bg-black/60 px-1 rounded">BALL</div>
          </div>
        </div>

      </div>

    </div>
  );
};
