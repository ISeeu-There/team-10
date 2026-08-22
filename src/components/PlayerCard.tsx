import React, { useState, useEffect, useRef } from 'react';
import { Player } from '../types';
import { MiniPitch } from './MiniPitch';
import { ClubBadge } from './ClubBadge';
import { ChevronLeft, ChevronRight, Zap, MoveHorizontal } from 'lucide-react';
import { motion, AnimatePresence, PanInfo } from 'motion/react';

interface PlayerCardProps {
  players: Player[];
  activePlayerIndex: number;
  onNextPlayer: () => void;
  onPrevPlayer: () => void;
  onSelectPlayer: (player: Player) => void;
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 60 : -60,
    opacity: 0,
    scale: 0.96,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { type: 'spring' as const, stiffness: 380, damping: 32 },
      opacity: { duration: 0.22 },
      scale: { duration: 0.22 },
    },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -60 : 60,
    opacity: 0,
    scale: 0.96,
    transition: {
      x: { type: 'spring' as const, stiffness: 380, damping: 32 },
      opacity: { duration: 0.18 },
      scale: { duration: 0.18 },
    },
  }),
};

export const PlayerCard: React.FC<PlayerCardProps> = ({
  players,
  activePlayerIndex,
  onNextPlayer,
  onPrevPlayer,
  onSelectPlayer,
}) => {
  const player = players[activePlayerIndex];
  const [direction, setDirection] = useState<number>(0);
  const prevIndexRef = useRef(activePlayerIndex);

  useEffect(() => {
    if (activePlayerIndex !== prevIndexRef.current) {
      // Determine swipe/slide direction
      const diff = activePlayerIndex - prevIndexRef.current;
      if (
        (diff > 0 && !(prevIndexRef.current === 0 && activePlayerIndex === players.length - 1)) ||
        (prevIndexRef.current === players.length - 1 && activePlayerIndex === 0)
      ) {
        setDirection(1);
      } else {
        setDirection(-1);
      }
      prevIndexRef.current = activePlayerIndex;
    }
  }, [activePlayerIndex, players.length]);

  const handleNext = () => {
    setDirection(1);
    onNextPlayer();
  };

  const handlePrev = () => {
    setDirection(-1);
    onPrevPlayer();
  };

  const handleDragEnd = (_e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const swipeThreshold = 40;
    const velocityThreshold = 250;

    if (info.offset.x < -swipeThreshold || info.velocity.x < -velocityThreshold) {
      // Swiped left -> Next player
      handleNext();
    } else if (info.offset.x > swipeThreshold || info.velocity.x > velocityThreshold) {
      // Swiped right -> Previous player
      handlePrev();
    }
  };

  return (
    <div className="bento-card p-5 md:p-6 flex flex-col justify-between h-full bg-gradient-to-b from-[#13141a] to-[#0e0f13] relative group select-none">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-red-600/10 blur-3xl pointer-events-none rounded-full"></div>

      {/* Top Header Row: Number, Position & Carousel Controls */}
      <div className="relative z-10 flex items-start justify-between">
        <div>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`header-${player.id}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              <div className="flex items-baseline gap-2">
                <span className="font-heading text-3xl md:text-4xl font-black text-red-500 tracking-tight drop-shadow-[0_0_12px_rgba(239,68,68,0.5)]">
                  {player.number}
                </span>
                <span className="font-heading text-2xl md:text-3xl font-black text-white tracking-wide">
                  {player.position}
                </span>
              </div>

              <div className="mt-1">
                <h2 className="font-heading text-xl md:text-2xl font-black tracking-wide text-white leading-tight">
                  {player.name}
                </h2>
                <div className="flex items-center gap-1.5 mt-0.5 text-xs text-zinc-400 font-semibold tracking-wider uppercase">
                  <span>{player.flag}</span>
                  <span>{player.country}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel controls with Drag hint */}
        <div className="flex flex-col items-end gap-1.5">
          <div className="flex items-center gap-1.5 bg-zinc-900/90 border border-zinc-700/80 rounded-lg p-1 shadow-lg">
            <button
              onClick={handlePrev}
              aria-label="Previous Player"
              className="p-1.5 rounded hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer active:scale-95"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="text-[11px] font-bold text-zinc-500 px-1">
              {activePlayerIndex + 1}/{players.length}
            </div>
            <button
              onClick={handleNext}
              aria-label="Next Player"
              className="p-1.5 rounded hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer active:scale-95"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-1 text-[10px] text-zinc-500 font-medium">
            <MoveHorizontal className="w-3 h-3 text-red-400 animate-pulse" />
            <span>Drag / Swipe</span>
          </div>
        </div>
      </div>

      {/* Main Mid Section: Interactive Draggable Player Hero Cutout & Mini Pitch */}
      <div className="relative my-3 flex items-center justify-between gap-2 min-h-[190px]">
        {/* Draggable Player Cutout Container */}
        <div className="relative flex-1 h-48 md:h-52 flex items-center justify-center touch-pan-y">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={player.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.4}
              onDragEnd={handleDragEnd}
              whileDrag={{ scale: 1.03, cursor: 'grabbing' }}
              className="relative w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing touch-none"
            >
              {/* Backlit gradient glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 pointer-events-none"></div>

              <img
                src={player.image}
                alt={player.name}
                draggable={false}
                className="h-full max-w-full object-cover object-top rounded-xl border border-zinc-800/80 shadow-2xl pointer-events-none group-hover:border-zinc-700 transition-colors"
                referrerPolicy="no-referrer"
              />

              {/* Real Madrid badge & player rating */}
              <div className="absolute bottom-2 left-2 z-20 flex items-center gap-1.5 bg-black/80 backdrop-blur-md px-2 py-0.5 rounded-full border border-red-500/40 pointer-events-none">
                <ClubBadge team="STREET TEAM" size="sm" className="w-4 h-4" />
                <span className="text-[10px] font-black text-red-400">RATING {player.stats.rating}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Tactical Mini Football Pitch Graphic */}
        <div className="shrink-0 flex flex-col items-center">
          <MiniPitch player={player} />
        </div>
      </div>

      {/* Player Bio Metrics Grid */}
      <div className="relative z-10 pt-3 border-t border-zinc-800/80 grid grid-cols-3 gap-2 text-left">
        <div>
          <div className="text-[10px] font-bold tracking-wider text-zinc-500 uppercase">Age</div>
          <div className="text-sm font-black text-zinc-100">{player.age}</div>
        </div>
        <div>
          <div className="text-[10px] font-bold tracking-wider text-zinc-500 uppercase">Height</div>
          <div className="text-sm font-black text-zinc-100">{player.height}</div>
        </div>
        <div>
          <div className="text-[10px] font-bold tracking-wider text-zinc-500 uppercase">Nat</div>
          <div className="text-sm font-black text-zinc-100 truncate">{player.nationality}</div>
        </div>
      </div>

      {/* Career & Dossier Action */}
      <div className="mt-3 pt-2.5 border-t border-zinc-800/60 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="text-[10px] font-bold tracking-widest text-red-400 uppercase">Career</div>
          <div className="flex items-center gap-1.5">
            <ClubBadge team="STREET TEAM" size="sm" className="w-4 h-4" />
            <span className="text-xs font-semibold text-zinc-300">{player.careerPeriod}</span>
          </div>
        </div>

        <button
          onClick={() => onSelectPlayer(player)}
          className="text-[11px] font-bold text-red-400 hover:text-red-300 hover:underline flex items-center gap-1 transition-colors cursor-pointer"
        >
          <span>Dossier</span>
          <Zap className="w-3 h-3 text-red-500" />
        </button>
      </div>
    </div>
  );
};

