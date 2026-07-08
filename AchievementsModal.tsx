import React from 'react';
import { X, Trophy, Lock, CheckCircle2 } from 'lucide-react';
import { LEVELS } from '../data/levels';
import { UserStats } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  stats: UserStats;
}

export const AchievementsModal: React.FC<Props> = ({ isOpen, onClose, stats }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-slate-950/80 animate-in fade-in duration-300">
      <div className="relative w-full max-w-2xl rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 p-6 sm:p-8 border border-slate-800 shadow-2xl shadow-rose-950/20 max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center rounded-full bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700 transition"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-rose-500 shadow-lg shadow-amber-500/20">
            <Trophy className="h-7 w-7 text-slate-950" />
          </div>
          <div>
            <h2 className="font-heading text-2xl font-bold text-white">Rahma's Royal Trophies</h2>
            <p className="text-sm text-slate-400">
              You've unlocked <span className="font-semibold text-amber-400">{stats.unlockedAchievements.length}</span> out of 5 Legendary Badges
            </p>
          </div>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {LEVELS.map((level) => {
            const isUnlocked = stats.unlockedAchievements.includes(level.unlockedBadge.id);
            const badge = level.unlockedBadge;

            return (
              <div
                key={level.id}
                className={`relative flex flex-col justify-between rounded-2xl p-5 border transition-all ${
                  isUnlocked
                    ? 'bg-gradient-to-br from-slate-800/80 to-slate-900 border-amber-500/40 shadow-xl shadow-amber-500/10'
                    : 'bg-slate-950/60 border-slate-800/80 opacity-60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-4xl">{badge.icon}</span>
                    {isUnlocked ? (
                      <span className="flex items-center gap-1 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300 border border-emerald-500/30">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Unlocked!
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-400 border border-slate-700">
                        <Lock className="h-3.5 w-3.5" /> Locked
                      </span>
                    )}
                  </div>
                  <h3 className={`font-heading font-bold text-lg mb-1 ${isUnlocked ? 'text-amber-300' : 'text-slate-400'}`}>
                    {badge.title}
                  </h3>
                  <p className="text-xs text-slate-300 mb-3 leading-relaxed">
                    {badge.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">Trial #{level.stageNumber}: {level.title}</span>
                  {isUnlocked && <span className="text-rose-400 font-semibold">+{level.pointsReward} Pts</span>}
                </div>
              </div>
            );
          })}
        </div>

        {/* Motivational bottom banner */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-rose-500/10 via-purple-500/10 to-indigo-500/10 p-4 border border-rose-500/20 text-center">
          <p className="text-sm font-medium text-slate-300">
            ⭐ Every unlocked badge brings you closer to your fully covered WhatsApp celebration at the final gateway!
          </p>
        </div>

      </div>
    </div>
  );
};
