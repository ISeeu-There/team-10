import React, { useEffect } from 'react';
import { Sponsor } from '../types';
import { SponsorLogo } from './SponsorLogo';
import { X, ExternalLink, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PartnersModalProps {
  sponsors: Sponsor[];
  isOpen: boolean;
  onClose: () => void;
}

export const PartnersModal: React.FC<PartnersModalProps> = ({
  sponsors,
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md cursor-pointer"
      >
        <motion.div
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-3xl bg-[#121319] border border-zinc-700/80 rounded-2xl p-6 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col cursor-default"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-zinc-900 border border-zinc-700 text-zinc-400 hover:text-white hover:border-red-500 transition-colors cursor-pointer z-20"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="pb-4 border-b border-zinc-800 shrink-0">
            <div className="text-[10px] font-black tracking-[0.25em] text-red-500 uppercase">
              GLOBAL ALLIANCES
            </div>
            <h2 className="font-heading text-3xl font-black text-white">
              OFFICIAL CLUB PARTNERS
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Co-creating the future of street football with leading global sports and technology innovators.
            </p>
          </div>

          {/* Partners Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6 overflow-y-auto">
            {sponsors.map((sponsor) => (
              <div
                key={sponsor.id}
                className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="h-10 w-28 flex items-center">
                    <SponsorLogo sponsor={sponsor.name} className="w-full text-zinc-200" />
                  </div>
                  <span className="px-2 py-0.5 rounded bg-zinc-950 text-[10px] font-black text-red-400 border border-zinc-800 uppercase">
                    {sponsor.category}
                  </span>
                </div>

                <div>
                  <div className="text-xs font-bold text-zinc-300 italic mb-1">
                    "{sponsor.tagline}"
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {sponsor.description}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-zinc-800/60 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-zinc-500 uppercase flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                    Verified Partner
                  </span>
                  <a
                    href={sponsor.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-red-400 hover:text-red-300 flex items-center gap-1"
                  >
                    <span>Website</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
