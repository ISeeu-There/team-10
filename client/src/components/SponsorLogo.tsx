import React from 'react';

interface SponsorLogoProps {
  sponsor: string;
  className?: string;
}

export const SponsorLogo: React.FC<SponsorLogoProps> = ({ sponsor, className = '' }) => {
  const name = sponsor.toLowerCase();

  // Emirates - Main Front-of-Shirt Global Partner
  if (name.includes('emirates')) {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <div className="flex flex-col items-center">
          <div className="bg-[#d71921] px-2.5 py-0.5 rounded-sm shadow-sm flex items-center justify-center">
            <span className="text-white font-serif font-black text-[13px] tracking-wider uppercase leading-none">
              Emirates
            </span>
          </div>
          <span className="text-[7.5px] font-bold tracking-[0.2em] text-[#d71921] uppercase mt-0.5">
            Fly Better
          </span>
        </div>
      </div>
    );
  }

  // Adidas - Technical Kit Partner
  if (name.includes('adidas')) {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <svg viewBox="0 0 100 50" className="w-full h-full fill-current">
          <path d="M22 38 L30 38 L16 14 L8 14 Z" />
          <path d="M42 38 L50 38 L30 6 L22 6 Z" />
          <path d="M62 38 L70 38 L44 0 L36 0 Z" />
          <text x="49" y="48" fontSize="9.5" fontWeight="900" textAnchor="middle" letterSpacing="1.5">adidas</text>
        </svg>
      </div>
    );
  }

  // HP - Global Technology & Sleeve Sponsor
  if (name.includes('hp')) {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <div className="flex items-center gap-1.5">
          <svg viewBox="0 0 40 40" className="w-7 h-7">
            <circle cx="20" cy="20" r="18" fill="#0096d6" />
            <text
              x="20"
              y="26"
              fontSize="20"
              fontWeight="900"
              fontStyle="italic"
              fontFamily="sans-serif"
              textAnchor="middle"
              fill="#ffffff"
            >
              hp
            </text>
          </svg>
          <span className="text-[10px] font-black tracking-widest text-zinc-300 hidden md:inline">TECH</span>
        </div>
      </div>
    );
  }

  // BMW - Official Automotive & Mobility Partner
  if (name.includes('bmw')) {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <div className="flex items-center gap-1.5">
          <svg viewBox="0 0 40 40" className="w-7 h-7">
            {/* Outer Ring */}
            <circle cx="20" cy="20" r="19" fill="#000000" stroke="#71717a" strokeWidth="1.5" />
            <text x="20" y="7.5" fontSize="5" fontWeight="bold" textAnchor="middle" fill="#ffffff" letterSpacing="2">BMW</text>
            {/* Inner Quad Circle */}
            <circle cx="20" cy="20" r="13" fill="#ffffff" stroke="#71717a" strokeWidth="1" />
            {/* Blue Quadrants */}
            <path d="M 20 7 A 13 13 0 0 1 33 20 L 20 20 Z" fill="#0066b1" />
            <path d="M 20 33 A 13 13 0 0 1 7 20 L 20 20 Z" fill="#0066b1" />
          </svg>
          <span className="text-[11px] font-black tracking-wider text-white">BMW</span>
        </div>
      </div>
    );
  }

  // Mahou - Historic Spanish Beer Partner
  if (name.includes('mahou')) {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <div className="flex flex-col items-center bg-[#c8102e] px-2.5 py-1 rounded shadow-sm border border-red-500/40">
          <span className="font-serif font-black text-xs md:text-sm tracking-wider text-white uppercase leading-none">
            Mahou
          </span>
          <div className="flex items-center gap-0.5 text-amber-300 text-[8px] mt-0.5">
            <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
          </div>
        </div>
      </div>
    );
  }

  // EA SPORTS / EA SPORTS FC - Gaming Partner
  if (name.includes('ea') || name.includes('fifa')) {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <div className="flex items-center gap-1.5 bg-black/60 px-2 py-0.5 rounded border border-zinc-700">
          <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-black font-black text-[10px]">
            FC
          </div>
          <span className="font-black text-xs tracking-wider text-white">
            EA <span className="text-emerald-400">SPORTS</span>
          </span>
        </div>
      </div>
    );
  }

  // Abbott - Health Science & Nutrition Partner
  if (name.includes('abbott')) {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <div className="flex items-center gap-1.5">
          <svg viewBox="0 0 30 30" className="w-5 h-5">
            <path d="M 5 25 L 15 5 L 25 25 Z" fill="none" stroke="#0096d6" strokeWidth="3" rx="2" />
            <circle cx="15" cy="18" r="3" fill="#0096d6" />
          </svg>
          <span className="font-sans font-black text-xs tracking-wider text-white">
            Abbott
          </span>
        </div>
      </div>
    );
  }

  // Nivea Men - Grooming Partner
  if (name.includes('nivea')) {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <div className="bg-[#003264] px-2.5 py-0.5 rounded border border-blue-400/40 flex items-center gap-1">
          <span className="font-black text-[11px] tracking-wider text-white">NIVEA</span>
          <span className="bg-white text-[#003264] font-black text-[9px] px-1 py-0.2 rounded-sm uppercase">MEN</span>
        </div>
      </div>
    );
  }

  // Sanitas - Medical Healthcare Partner
  if (name.includes('sanitas')) {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 bg-sky-500 rounded-sm flex items-center justify-center text-white font-black text-xs leading-none">
            +
          </div>
          <span className="font-sans font-black text-xs tracking-wide text-white">
            Sanitas
          </span>
        </div>
      </div>
    );
  }

  // Hankook - Official Tire Partner
  if (name.includes('hankook')) {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <div className="flex items-center gap-1">
          <span className="text-[#ff5500] font-black text-sm">»</span>
          <span className="font-black text-xs tracking-wider text-white uppercase italic">
            Hankook
          </span>
        </div>
      </div>
    );
  }

  // Fallback for any other sponsor
  return (
    <div className={`inline-flex items-center justify-center text-xs font-bold text-zinc-300 uppercase tracking-wider ${className}`}>
      {sponsor}
    </div>
  );
};
