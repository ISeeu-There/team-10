import React from 'react';
import { Player } from '../types';

interface MiniPitchProps {
  player: Player;
  className?: string;
}

export const MiniPitch: React.FC<MiniPitchProps> = ({ player, className = '' }) => {
  // Determine highlighted box coordinates based on standard football tactical board (100x150 pitch)
  const getZoneRect = (zone: string) => {
    switch (zone.toLowerCase()) {
      case 'gk':
        // Defending goal line / 6-yard box
        return { x: 34, y: 132, width: 32, height: 14, label: 'GK' };
      case 'cb':
        // Defending penalty box / central defense
        return { x: 32, y: 104, width: 36, height: 22, label: 'CB' };
      case 'lb':
        // Defending left flank
        return { x: 5, y: 94, width: 26, height: 28, label: 'LB' };
      case 'rb':
        // Defending right flank
        return { x: 69, y: 94, width: 26, height: 28, label: 'RB' };
      case 'cdm':
      case 'cm':
        // Central midfield / circle area
        return { x: 28, y: 64, width: 44, height: 22, label: 'CM' };
      case 'cam':
        // Attacking midfield (upper center)
        return { x: 28, y: 40, width: 44, height: 22, label: 'CAM' };
      case 'lw':
        // Attacking left wing
        return { x: 5, y: 16, width: 26, height: 30, label: 'LW' };
      case 'rw':
        // Attacking right wing
        return { x: 69, y: 16, width: 26, height: 30, label: 'RW' };
      case 'st':
      case 'cf':
        // Striker / attacking box
        return { x: 32, y: 10, width: 36, height: 22, label: 'ST' };
      default:
        return { x: 30, y: 40, width: 40, height: 25, label: 'POS' };
    }
  };

  const zone = getZoneRect(player.pitchPosition.zone);
  const dotX = zone.x + zone.width / 2;
  const dotY = zone.y + zone.height / 2;

  return (
    <div className={`relative w-24 h-40 bg-[#121915] rounded-lg border border-emerald-900/40 p-1.5 shadow-inner overflow-hidden flex flex-col justify-between ${className}`}>
      {/* Grass texture / tactical pitch lines */}
      <svg viewBox="0 0 100 150" className="w-full h-full">
        {/* Outer pitch border */}
        <rect x="2" y="2" width="96" height="146" fill="none" stroke="#10b981" strokeWidth="1.5" opacity="0.35" rx="2" />
        
        {/* Halfway line */}
        <line x1="2" y1="75" x2="98" y2="75" stroke="#10b981" strokeWidth="1.5" opacity="0.35" />
        
        {/* Center circle */}
        <circle cx="50" cy="75" r="18" fill="none" stroke="#10b981" strokeWidth="1.5" opacity="0.35" />
        <circle cx="50" cy="75" r="2" fill="#10b981" opacity="0.5" />

        {/* Top Penalty Area (Opponent) */}
        <rect x="20" y="2" width="60" height="28" fill="none" stroke="#10b981" strokeWidth="1.5" opacity="0.35" />
        <rect x="34" y="2" width="32" height="10" fill="none" stroke="#10b981" strokeWidth="1.2" opacity="0.3" />
        <path d="M 36 30 A 14 14 0 0 0 64 30" fill="none" stroke="#10b981" strokeWidth="1.2" opacity="0.3" />

        {/* Bottom Penalty Area (Defending) */}
        <rect x="20" y="120" width="60" height="28" fill="none" stroke="#10b981" strokeWidth="1.5" opacity="0.35" />
        <rect x="34" y="138" width="32" height="10" fill="none" stroke="#10b981" strokeWidth="1.2" opacity="0.3" />
        <path d="M 36 120 A 14 14 0 0 1 64 120" fill="none" stroke="#10b981" strokeWidth="1.2" opacity="0.3" />

        {/* Dynamic Highlighted Tactical Zone */}
        <g className="transition-all duration-500 ease-out">
          <rect
            x={zone.x}
            y={zone.y}
            width={zone.width}
            height={zone.height}
            fill="#e11d48"
            opacity="0.75"
            rx="3"
            className="animate-pulse"
          />
          {/* Active Player Pin Dot - Exact Center of Tactical Zone */}
          <circle
            cx={dotX}
            cy={dotY}
            r="4"
            fill="#ffffff"
            stroke="#9f1239"
            strokeWidth="1.5"
            className="drop-shadow-[0_0_6px_rgba(255,255,255,0.8)]"
          />
        </g>
      </svg>

      {/* Position tag overlay */}
      <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 border border-zinc-700/60 text-[9px] font-black tracking-wider text-white">
        {player.position}
      </div>
    </div>
  );
};
