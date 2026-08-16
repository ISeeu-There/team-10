import React from 'react';

interface SponsorLogoProps {
  sponsor: string;
  className?: string;
}

export const SponsorLogo: React.FC<SponsorLogoProps> = ({ sponsor, className = '' }) => {
  const name = sponsor.toLowerCase();

  if (name.includes('adidas')) {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <svg viewBox="0 0 100 50" className="w-full h-full fill-current">
          <path d="M22 38 L30 38 L16 14 L8 14 Z" />
          <path d="M42 38 L50 38 L30 6 L22 6 Z" />
          <path d="M62 38 L70 38 L44 0 L36 0 Z" />
          <text x="50" y="48" fontSize="9" fontWeight="900" textAnchor="middle" letterSpacing="2">adidas</text>
        </svg>
      </div>
    );
  }

  if (name.includes('nike')) {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <svg viewBox="0 0 100 40" className="w-full h-full fill-current">
          <path d="M 10,25 C 25,28 45,28 75,10 C 55,20 30,22 18,22 C 12,22 10,25 10,25 Z M 15,22 C 28,18 60,12 92,2 C 85,15 50,38 25,38 C 12,38 8,30 15,22 Z" />
        </svg>
      </div>
    );
  }

  if (name.includes('gatorade')) {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <svg viewBox="0 0 90 60" className="w-full h-full">
          <text x="40" y="48" fontSize="48" fontWeight="900" fontFamily="sans-serif" fill="#ffffff">G</text>
          {/* Lightning Bolt inside G */}
          <polygon points="40,12 28,34 38,34 32,54 52,28 40,28" fill="#f97316" stroke="#ea580c" strokeWidth="1.5" />
          <text x="45" y="58" fontSize="7" fontWeight="bold" fill="#a1a1aa" letterSpacing="1">GATORADE</text>
        </svg>
      </div>
    );
  }

  if (name.includes('bodyarmor')) {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <div className="flex flex-col items-center">
          <span className="font-black text-xs md:text-sm tracking-widest text-white leading-none">BODYARMOR</span>
          <span className="text-[8px] tracking-wider text-zinc-400 font-semibold uppercase mt-0.5">Sports Drink</span>
        </div>
      </div>
    );
  }

  if (name.includes('redbull') || name.includes('red bull')) {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded-full bg-amber-400 flex items-center justify-center shadow-sm">
            <div className="w-2.5 h-1.5 bg-red-600 rounded-sm"></div>
          </div>
          <span className="font-black text-xs md:text-sm tracking-tight text-red-500">Red<span className="text-amber-400">Bull</span></span>
        </div>
      </div>
    );
  }

  if (name.includes('verizon')) {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <div className="flex items-baseline gap-0.5">
          <span className="font-bold text-xs md:text-sm tracking-tight text-white italic">verizon</span>
          <span className="text-red-500 font-black text-sm">✓</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center justify-center text-xs font-bold text-zinc-300 uppercase tracking-wider ${className}`}>
      {sponsor}
    </div>
  );
};
