import React from 'react';
import { Play, CheckCircle2, Lock, Sparkles, HelpCircle } from 'lucide-react';
import { LEVELS } from '../data/levels';
import { LevelId, UserStats } from '../types';
import { sounds } from '../utils/audio';

interface Props {
  stats: UserStats;
  onSelectLevel: (id: LevelId) => void;
  onDirectToCelebration: () => void;
}

export const LevelMap: React.FC<Props> = ({ stats, onSelectLevel, onDirectToCelebration }) => {
  return (
    <div className="relative flex flex-1 flex-col items-center justify-center px-4 py-10 max-w-6xl mx-auto w-full">
      
      {/* Title Header */}
      <div className="text-center mb-12">
        <h2 className="font-heading text-3xl sm:text-5xl font-black text-white mb-3">
          The Interactive SME Arena
        </h2>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
          Conquer these interactive trials to demonstrate your unmatched SME mastery. Earn trophies to power up the ultimate VIP Gateway!
        </p>
      </div>

      {/* Levels Path Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full mb-14">
        {LEVELS.map((level) => {
          const isCompleted = stats.completedLevels.includes(level.id);
          // Let's make level 1 ready, and subsequent levels ready if previous is completed OR let's make them all playable so she has total freedom!
          const isPlayable = true; 

          return (
            <div
              key={level.id}
              onClick={() => {
                sounds.playClick();
                onSelectLevel(level.id);
              }}
              className={`group relative flex flex-col justify-between rounded-3xl p-6 border transition-all duration-300 cursor-pointer overflow-hidden ${
                isCompleted
                  ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-emerald-500/50 shadow-xl shadow-emerald-950/20 hover:border-emerald-400'
                  : isPlayable
                  ? 'bg-gradient-to-br from-slate-900 to-slate-950 border-rose-500/40 shadow-xl shadow-rose-950/20 hover:border-rose-400 hover:scale-[1.02]'
                  : 'bg-slate-950/80 border-slate-800 opacity-60'
              }`}
            >
              {/* Card top badge */}
              <div className="flex items-center justify-between mb-4">
                <span className="flex items-center gap-1.5 font-heading font-bold text-xs uppercase tracking-wider text-slate-400">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-800 text-amber-400">
                    {level.stageNumber}
                  </span>
                  Stage {level.stageNumber}
                </span>

                {isCompleted ? (
                  <span className="flex items-center gap-1 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-400 border border-emerald-500/30">
                    <CheckCircle2 className="h-4 w-4" /> Victory
                  </span>
                ) : isPlayable ? (
                  <span className="flex items-center gap-1 rounded-full bg-rose-500/20 px-3 py-1 text-xs font-bold text-rose-300 border border-rose-500/30">
                    <Play className="h-3 w-3 fill-current" /> Ready
                  </span>
                ) : (
                  <span className="flex items-center gap-1 rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-400">
                    <Lock className="h-3 w-3" /> Locked
                  </span>
                )}
              </div>

              {/* Game Info */}
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl">{level.unlockedBadge.icon}</span>
                  <h3 className="font-heading text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                    {level.title}
                  </h3>
                </div>

                <span className="inline-block rounded-md bg-purple-500/10 px-2 py-0.5 text-xs font-semibold text-purple-300 border border-purple-500/20 mb-3">
                  {level.gameType}
                </span>

                <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed mb-4">
                  {level.description}
                </p>
              </div>

              {/* Romantic hint snippet & Action */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[11px] text-rose-300/90 font-medium">
                  <HelpCircle className="h-3.5 w-3.5 text-rose-400 shrink-0" />
                  <span className="line-clamp-1 italic">"{level.romanticHint.slice(0, 48)}..."</span>
                </div>

                <div className="flex items-center gap-1 font-heading text-xs font-bold text-amber-400 ml-2">
                  <span>+{level.pointsReward}</span>
                  <span>Pts</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* The Final Celebration Pass Banner Button */}
      <div className="w-full max-w-4xl rounded-3xl bg-gradient-to-r from-rose-600 via-purple-600 to-indigo-600 p-1 shadow-2xl shadow-rose-950 text-center animate-gold-glow">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 rounded-[22px] bg-slate-950 p-6 sm:p-8">
          <div className="text-left">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm uppercase tracking-widest mb-1 font-heading">
              <Sparkles className="h-4 w-4" /> Ultimate SME Gateway
            </div>
            <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white mb-2">
              Rahma's Royal Celebration Page 🎉
            </h3>
            <p className="text-sm text-slate-300 max-w-xl">
              When you're ready to celebrate your hard-won SME title, step through this VIP gateway. Provide your celebration dream, and I'll handle 100% of the arrangements!
            </p>
          </div>

          <button
            onClick={() => {
              sounds.playSuccess();
              onDirectToCelebration();
            }}
            className="group relative inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 px-8 py-5 font-heading text-base sm:text-lg font-black text-slate-950 shadow-xl shadow-amber-500/20 transition-all hover:scale-105 active:scale-95 cursor-pointer shrink-0"
          >
            <span>Proceed to Celebration</span>
            <Play className="h-5 w-5 fill-slate-950 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>

    </div>
  );
};
