import React, { useEffect, useState } from 'react';
import { triggerMiniConfetti } from '../utils/confetti';
import { Sparkles } from 'lucide-react';

interface Props {
  onConfettiClick: () => void;
}

export const ConfettiListener: React.FC<Props> = ({ onConfettiClick }) => {
  const [sparklesCount, setSparklesCount] = useState(0);

  useEffect(() => {
    const handleWindowClick = (e: MouseEvent) => {
      // Don't trigger if they are clicking an input or textarea to avoid disruption while typing
      const target = e.target as HTMLElement;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }

      // 35% chance on any random click
      if (Math.random() < 0.35) {
        triggerMiniConfetti(e.clientX, e.clientY);
        onConfettiClick();
      }
    };

    window.addEventListener('click', handleWindowClick);
    return () => window.removeEventListener('click', handleWindowClick);
  }, [onConfettiClick]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2">
      {sparklesCount > 0 && (
        <span className="animate-float rounded-full bg-rose-500/20 px-3 py-1 text-xs font-semibold text-rose-300 backdrop-blur-md border border-rose-500/30 shadow-lg">
          {sparklesCount} Surprise Sparkles! ✨
        </span>
      )}
      <button
        onClick={(e) => {
          e.stopPropagation();
          triggerMiniConfetti(e.clientX, e.clientY);
          setSparklesCount((prev) => prev + 1);
          onConfettiClick();
        }}
        title="Click for instant celebratory magic!"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 p-0.5 shadow-xl shadow-rose-950/50 transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer"
      >
        <div className="flex h-full w-full items-center justify-center rounded-full bg-slate-950/80 transition-all group-hover:bg-transparent">
          <Sparkles className="h-6 w-6 text-amber-300 transition-transform group-hover:rotate-180" />
        </div>
      </button>
    </div>
  );
};
