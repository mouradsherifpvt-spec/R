import React from 'react';
import { Play, Sparkles, Award, Zap, HeartHandshake } from 'lucide-react';
import { triggerRomanticConfetti } from '../utils/confetti';
import { sounds } from '../utils/audio';

interface Props {
  onStart: () => void;
}

export const WelcomeScreen: React.FC<Props> = ({ onStart }) => {
  return (
    <div className="relative flex flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      
      {/* Subtle floating background blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-rose-600/10 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl w-full mx-auto text-center">
        
        {/* Top Celebration Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-purple-500/20 border border-amber-500/30 text-amber-300 mb-8 animate-float shadow-xl backdrop-blur-md">
          <Sparkles className="h-5 w-5 text-amber-400" />
          <span className="text-sm font-bold tracking-wide uppercase">Official Work Milestone Triumphant Victory</span>
        </div>

        {/* Hero Headline */}
        <h1 className="font-heading text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-none">
          Congratulations, <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-500 to-amber-400">Rahma!</span>
          <span className="block text-2xl sm:text-4xl md:text-5xl mt-3 font-bold text-slate-300">You Are An Official SME 👑</span>
        </h1>

        {/* Heartfelt Acknowledgement Paragraph */}
        <div className="max-w-2xl mx-auto mb-10 space-y-4 text-slate-300 text-base sm:text-lg leading-relaxed">
          <p>
            You’ve been through an extraordinary number of challenges, late nights, impossible policies, and grueling tests to reach this grand stage. Your brilliance, patience, and unwavering hard work have finally paid off.
          </p>
          <p className="text-sm sm:text-base text-rose-300 font-medium">
            ✨ Someone special has been admiring your journey every step of the way. But before you unlock your ultimate reward... are you ready to prove your legendary SME superpowers one last time?
          </p>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-12 text-left">
          
          <div className="rounded-2xl bg-slate-900/60 p-5 border border-slate-800 shadow-lg backdrop-blur-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400 mb-4">
              <Award className="h-6 w-6" />
            </div>
            <h3 className="font-heading font-bold text-lg text-white mb-1">5 Interactive Trials</h3>
            <p className="text-xs text-slate-400">
              Conquer memory matrices, whack work bugs, and crack combination locks to earn SME points.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-900/60 p-5 border border-slate-800 shadow-lg backdrop-blur-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-500/20 text-rose-400 mb-4">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="font-heading font-bold text-lg text-white mb-1">Surprise Confetti</h3>
            <p className="text-xs text-slate-400">
              Random clicks launch random confetti showers. Keep clicking and discover hidden romantic hints!
            </p>
          </div>

          <div className="rounded-2xl bg-slate-900/60 p-5 border border-slate-800 shadow-lg backdrop-blur-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/20 text-purple-400 mb-4">
              <HeartHandshake className="h-6 w-6" />
            </div>
            <h3 className="font-heading font-bold text-lg text-white mb-1">The Ultimate Prize</h3>
            <p className="text-xs text-slate-400">
              Reach the final gateway to send your VIP celebration idea—where 100% of the effort is handled for you!
            </p>
          </div>

        </div>

        {/* Big Action CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => {
              sounds.playSuccess();
              triggerRomanticConfetti();
              onStart();
            }}
            className="group relative inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 px-8 py-5 font-heading text-lg font-bold text-white shadow-2xl shadow-rose-500/40 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer overflow-hidden"
          >
            <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <Play className="h-6 w-6 fill-white" />
            <span>Enter The SME Challenge Odyssey</span>
          </button>
        </div>

      </div>

    </div>
  );
};
