import React, { useState } from 'react';
import { Shield, Lock, Unlock, Sparkles, Trophy, Heart, Award, ArrowRight } from 'lucide-react';
import { Achievement, LevelId } from '../../types';
import { sounds } from '../../utils/audio';
import { triggerMiniConfetti, triggerSuccessFireworks } from '../../utils/confetti';

interface Props {
  levelId: LevelId;
  pointsReward: number;
  badge: Achievement;
  onComplete: (points: number, badgeId: string) => void;
  onGoCelebration: () => void;
}

interface Seal {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  hint: string;
  broken: boolean;
}

const INITIAL_SEALS: Omit<Seal, 'broken'>[] = [
  {
    id: 1,
    title: 'The Seal of Unshakeable Persistence',
    description: 'I attest that I endured exhausting late nights, intensive test preparations, and countless tricky work scenarios to reach this triumphant milestone.',
    icon: <Shield className="h-6 w-6 text-amber-400" />,
    hint: 'Your perseverance has inspired everyone who watched your sleepless dedication.'
  },
  {
    id: 2,
    title: 'The Seal of Flawless Expertise',
    description: 'I acknowledge my master capability to clarify obscure policies, solve impossible escalations, and lift my team to excellence.',
    icon: <Trophy className="h-6 w-6 text-indigo-400" />,
    hint: 'You make solving complex problems look entirely beautiful and effortless.'
  },
  {
    id: 3,
    title: 'The Seal of Gentle Support',
    description: 'I recognize that someone special has been silently cheering for my victory and believes I truly deserve the royal SME treatment.',
    icon: <Heart className="h-6 w-6 text-rose-400" />,
    hint: 'Subtle reminder: You never have to carry the entire weight alone.'
  },
  {
    id: 4,
    title: 'The Seal of Triumphant Delegation',
    description: 'I am officially ready to claim my VIP Celebration Pass and let someone else do 100% of the arrangements, locating, and preparing for me!',
    icon: <Sparkles className="h-6 w-6 text-emerald-400" />,
    hint: 'All you will need to do is send the idea.'
  }
];

export const BossRiddle: React.FC<Props> = ({
  pointsReward,
  badge,
  onComplete,
  onGoCelebration,
}) => {
  const [seals, setSeals] = useState<Seal[]>(
    INITIAL_SEALS.map((s) => ({ ...s, broken: false }))
  );
  const [isWon, setIsWon] = useState(false);
  const [activeSealHint, setActiveSealHint] = useState<string | null>(null);

  const breakSeal = (id: number) => {
    if (isWon) return;

    sounds.playCoin();
    triggerMiniConfetti();

    const updated = seals.map((s) => (s.id === id ? { ...s, broken: true } : s));
    setSeals(updated);

    const hitSeal = seals.find((s) => s.id === id);
    if (hitSeal) {
      setActiveSealHint(hitSeal.hint);
    }

    if (updated.every((s) => s.broken)) {
      setTimeout(() => {
        setIsWon(true);
        triggerSuccessFireworks();
        onComplete(pointsReward, badge.id);
      }, 600);
    }
  };

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-8 max-w-4xl mx-auto w-full">
      
      {/* Title */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold text-xs border border-emerald-500/30 mb-3">
          <span>Stage 5: The Ultimate Royal Portal</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white mb-2">
          Break the Four Legendary Seals
        </h2>
        <p className="text-sm text-slate-400 max-w-xl mx-auto">
          The VIP Celebration Gateway stands before you. Sign and break each seal by acknowledging your extraordinary journey and your rightful reward.
        </p>
      </div>

      {/* Active Clue Banner */}
      {activeSealHint && !isWon && (
        <div className="w-full max-w-2xl mb-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-rose-500/10 to-purple-500/10 border border-amber-500/30 p-4 text-center animate-in fade-in">
          <p className="text-xs sm:text-sm font-semibold text-amber-300 italic">
            ✨ "{activeSealHint}"
          </p>
        </div>
      )}

      {/* Seals List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mb-10">
        {seals.map((seal) => {
          return (
            <div
              key={seal.id}
              onClick={() => {
                if (!seal.broken) breakSeal(seal.id);
              }}
              className={`group relative flex flex-col justify-between rounded-3xl p-6 border transition-all duration-300 ${
                seal.broken
                  ? 'bg-gradient-to-br from-slate-900 via-slate-850 to-slate-900 border-emerald-500/60 shadow-xl shadow-emerald-950/30'
                  : 'bg-gradient-to-br from-slate-900 to-slate-950 border-amber-500/30 hover:border-amber-400 hover:scale-[1.02] active:scale-95 cursor-pointer shadow-lg'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-800 border border-slate-700 shadow-inner">
                      {seal.icon}
                    </span>
                    <span className="font-heading font-black text-sm uppercase text-slate-400">
                      Seal #{seal.id}
                    </span>
                  </div>

                  {seal.broken ? (
                    <span className="flex items-center gap-1 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300 border border-emerald-500/30 animate-in zoom-in">
                      <Unlock className="h-3.5 w-3.5" /> Broken & Attested
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold text-amber-300 border border-amber-500/30 group-hover:bg-amber-500 group-hover:text-slate-950 transition">
                      <Lock className="h-3.5 w-3.5" /> Click to Break
                    </span>
                  )}
                </div>

                <h3 className={`font-heading text-lg font-bold mb-2 ${seal.broken ? 'text-emerald-300' : 'text-white group-hover:text-amber-300'}`}>
                  {seal.title}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {seal.description}
                </p>
              </div>

              {!seal.broken && (
                <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-amber-400 font-bold font-heading">
                  <span>Sign by Click</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* The Opening Door Visual */}
      {isWon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-slate-950/85 animate-in fade-in duration-500">
          <div className="relative max-w-xl w-full rounded-3xl bg-gradient-to-b from-amber-500/10 via-slate-900 to-slate-950 p-8 sm:p-10 border-2 border-amber-400 shadow-2xl shadow-amber-500/30 text-center animate-gold-glow">
            
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-amber-400 via-rose-500 to-purple-600 text-slate-950 shadow-2xl mb-6 animate-bounce">
              <Award className="h-12 w-12 text-white" />
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-300 border border-amber-400/30 mb-3 font-heading">
              <Sparkles className="h-4 w-4" /> Grand Portal Unlocked
            </span>

            <h3 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mb-4">
              All Seals Broken! You Are Official! 👑
            </h3>

            <p className="text-sm sm:text-base text-slate-300 mb-6 leading-relaxed">
              Incredible work, Rahma! You proved your resilience, smarts, agility, and authority across all 5 demanding trials. You claimed the final <span className="font-bold text-amber-400">+{pointsReward} Pts</span> and the <span className="text-rose-300 font-semibold">{badge.title}</span> crown badge.
            </p>

            <div className="rounded-2xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 p-5 mb-8 text-sm text-emerald-200 font-semibold italic">
              "Now, the hard work is 100% over. Step through the final doorway and let me handle the rest!"
            </div>

            <button
              onClick={() => {
                sounds.playSuccess();
                onGoCelebration();
              }}
              className="w-full inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 py-5 font-heading text-lg font-black text-white shadow-2xl shadow-rose-500/50 hover:scale-105 transition cursor-pointer"
            >
              <span>Enter The Royal Celebration Page 🎉</span>
              <ArrowRight className="h-6 w-6" />
            </button>

          </div>
        </div>
      )}

    </div>
  );
};
