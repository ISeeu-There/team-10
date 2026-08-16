import React from 'react';

interface ClubBadgeProps {
  team: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const ClubBadge: React.FC<ClubBadgeProps> = ({ team, className = '', size = 'md' }) => {
  const sizeMap = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
    xl: 'w-20 h-20',
  };

  const currentSize = sizeMap[size];

  switch (team.toUpperCase()) {
    case 'STREET TEAM':
    case 'STREET TEAM FC':
    case 'ST':
      return (
        <div className={`relative inline-flex items-center justify-center ${currentSize} ${className}`}>
          <svg viewBox="0 0 100 110" className="w-full h-full drop-shadow-[0_2px_10px_rgba(225,29,72,0.4)]">
            <defs>
              <linearGradient id="stRedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff2a4d" />
                <stop offset="100%" stopColor="#b91c1c" />
              </linearGradient>
              <linearGradient id="stDarkGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1c1d22" />
                <stop offset="100%" stopColor="#0c0d10" />
              </linearGradient>
            </defs>
            {/* Shield Outline */}
            <path
              d="M 50 2 L 94 18 C 94 65 75 95 50 108 C 25 95 6 65 6 18 Z"
              fill="url(#stDarkGrad)"
              stroke="url(#stRedGrad)"
              strokeWidth="4"
            />
            {/* Inner Red Badge Arc */}
            <path
              d="M 50 10 L 86 24 C 86 60 70 86 50 98 C 30 86 14 60 14 24 Z"
              fill="#0f1014"
              stroke="#27272a"
              strokeWidth="1.5"
            />
            {/* 5T Stylized Monogram */}
            <g transform="translate(18, 22) scale(0.65)">
              {/* Number 5 in Red */}
              <path
                d="M 12 10 L 52 10 L 46 32 L 28 32 C 38 32 50 38 50 56 C 50 74 36 84 18 84 C 8 84 2 80 0 76 L 6 60 C 10 64 16 68 24 68 C 32 68 36 62 36 54 C 36 46 30 42 20 42 L 8 42 Z"
                fill="url(#stRedGrad)"
              />
              {/* Letter T Interlocking */}
              <path
                d="M 48 10 L 92 10 L 92 26 L 76 26 L 76 84 L 60 84 L 60 26 L 48 26 Z"
                fill="#ffffff"
              />
            </g>
          </svg>
        </div>
      );

    case 'RED TIGERS':
    case 'RT':
      return (
        <div className={`relative inline-flex items-center justify-center ${currentSize} ${className}`}>
          <svg viewBox="0 0 100 110" className="w-full h-full drop-shadow-[0_2px_10px_rgba(249,115,22,0.4)]">
            <defs>
              <linearGradient id="tigerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f97316" />
                <stop offset="50%" stopColor="#ea580c" />
                <stop offset="100%" stopColor="#c2410c" />
              </linearGradient>
            </defs>
            <path
              d="M 50 4 L 92 20 C 92 65 74 94 50 106 C 26 94 8 65 8 20 Z"
              fill="#18181b"
              stroke="url(#tigerGrad)"
              strokeWidth="4"
            />
            {/* Tiger Face Illustration */}
            <g transform="translate(25, 24) scale(0.52)">
              <polygon points="50,10 65,35 85,25 75,55 95,65 70,85 50,75 30,85 5,65 25,55 15,25 35,35" fill="url(#tigerGrad)" />
              <polygon points="50,20 60,38 75,30 68,52 82,60 62,75 50,68 38,75 18,60 32,52 25,30 40,38" fill="#18181b" />
              {/* Tiger Eyes */}
              <polygon points="35,46 45,52 35,54" fill="#ffffff" />
              <polygon points="65,46 55,52 65,54" fill="#ffffff" />
              <circle cx="41" cy="50" r="2" fill="#000000" />
              <circle cx="59" cy="50" r="2" fill="#000000" />
              {/* Fangs */}
              <polygon points="42,66 45,74 48,66" fill="#ffffff" />
              <polygon points="52,66 55,74 58,66" fill="#ffffff" />
            </g>
          </svg>
        </div>
      );

    case 'BLACK WOLVES':
    case 'BW':
      return (
        <div className={`relative inline-flex items-center justify-center ${currentSize} ${className}`}>
          <svg viewBox="0 0 100 110" className="w-full h-full drop-shadow-[0_2px_8px_rgba(161,161,170,0.3)]">
            <path
              d="M 50 4 L 92 20 C 92 65 74 94 50 106 C 26 94 8 65 8 20 Z"
              fill="#18181b"
              stroke="#71717a"
              strokeWidth="4"
            />
            {/* Wolf Head Crest */}
            <g transform="translate(25, 22) scale(0.5)">
              <polygon points="50,5 30,40 10,25 22,60 5,80 35,90 50,75 65,90 95,80 78,60 90,25 70,40" fill="#e4e4e7" />
              <polygon points="50,20 38,45 25,35 32,60 20,75 40,80 50,70 60,80 80,75 68,60 75,35 62,45" fill="#18181b" />
              <polygon points="36,50 44,56 36,58" fill="#38bdf8" />
              <polygon points="64,50 56,56 64,58" fill="#38bdf8" />
            </g>
          </svg>
        </div>
      );

    case 'URBAN FC':
    case 'UFC':
      return (
        <div className={`relative inline-flex items-center justify-center ${currentSize} ${className}`}>
          <svg viewBox="0 0 100 110" className="w-full h-full">
            <path
              d="M 50 4 L 92 20 C 92 65 74 94 50 106 C 26 94 8 65 8 20 Z"
              fill="#18181b"
              stroke="#e4e4e7"
              strokeWidth="4"
            />
            {/* U Monogram */}
            <text
              x="50"
              y="70"
              fontSize="48"
              fontWeight="900"
              fontFamily="sans-serif"
              textAnchor="middle"
              fill="#ffffff"
            >
              U
            </text>
          </svg>
        </div>
      );

    case 'NORTH SIDE':
    case 'NS':
      return (
        <div className={`relative inline-flex items-center justify-center ${currentSize} ${className}`}>
          <svg viewBox="0 0 100 110" className="w-full h-full">
            <path
              d="M 50 4 L 92 20 C 92 65 74 94 50 106 C 26 94 8 65 8 20 Z"
              fill="#18181b"
              stroke="#94a3b8"
              strokeWidth="4"
            />
            {/* N Compass Monogram */}
            <text
              x="50"
              y="70"
              fontSize="46"
              fontWeight="900"
              fontFamily="sans-serif"
              textAnchor="middle"
              fill="#38bdf8"
            >
              N
            </text>
          </svg>
        </div>
      );

    case 'CITY FC':
    case 'CFC':
      return (
        <div className={`relative inline-flex items-center justify-center ${currentSize} ${className}`}>
          <svg viewBox="0 0 100 110" className="w-full h-full">
            <path
              d="M 50 4 L 92 20 C 92 65 74 94 50 106 C 26 94 8 65 8 20 Z"
              fill="#18181b"
              stroke="#fb923c"
              strokeWidth="4"
            />
            <circle cx="50" cy="55" r="28" fill="#c2410c" />
            <text x="50" y="62" fontSize="22" fontWeight="bold" textAnchor="middle" fill="#fff">CITY</text>
          </svg>
        </div>
      );

    default:
      return (
        <div className={`relative inline-flex items-center justify-center ${currentSize} rounded-full bg-zinc-900 border border-zinc-700 text-xs font-black text-white ${className}`}>
          {team.substring(0, 3).toUpperCase()}
        </div>
      );
  }
};
