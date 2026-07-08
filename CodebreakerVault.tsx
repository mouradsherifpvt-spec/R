import React, { useState } from 'react';
import { Key, ShieldCheck, Sparkles, CheckCircle2, Lock, ArrowRight, HelpCircle } from 'lucide-react';
import { Achievement, LevelId } from '../../types';
import { sounds } from '../../utils/audio';
import { triggerMiniConfetti, triggerSuccessFireworks } from '../../utils/confetti';

interface Props {
  levelId: LevelId;
  pointsReward: number;
  badge: Achievement;
  onComplete: (points: number, badgeId: string) => void;
  onNextLevel: () => void;
}

interface Riddle {
  id: number;
  question: string;
  subtitle: string;
  options: { label: string; text: string; correct: boolean }[];
  hint: string;
}

const RIDDLES: Riddle[] = [
  {
    id: 1,
    question: 'When an overwhelmingly complex SME escalation arrives with absolutely zero documentation, what does Rahma do?',
    subtitle: 'Security Protocol #1: Reaction under fire',
    options: [
      { label: 'A', text: 'Stare at the screen and consider shifting careers to professional baking.', correct: false },
      { label: 'B', text: 'Engage laser focus + flawless logic to solve it flawlessly. 👑', correct: true },
      { label: 'C', text: 'Swiftly assign the ticket to the newest intern and walk away.', correct: false },
    ],
    hint: 'A true SME knows their mind is sharper than any internal wiki document.'
  },
  {
    id: 2,
    question: 'What is the exact number of people in this universe who believe you can conquer absolutely any challenge unconditionally?',
    subtitle: 'Security Protocol #2: Unwavering Support',
    options: [
      { label: 'A', text: 'Just my trusty work laptop and my coffee mug.', correct: false },
      { label: 'B', text: 'Infinity (Especially your secret #1 fan who is excited to plan your celebration!) 💖', correct: true },
      { label: 'C', text: 'Only the HR department during performance reviews.', correct: false },
    ],
    hint: 'Look closely for the sweet subtle hint... Someone is extremely proud of your sleepless nights.'
  },
  {
    id: 3,
    question: 'How do your senior colleagues react when you effortlessly clarify tricky policy questions they struggled with for days?',
    subtitle: 'Security Protocol #3: Team Impact',
    options: [
      { label: 'A', text: 'Absolute stunned awe and massive gratitude. ⭐', correct: true },
      { label: 'B', text: 'They casually nod while pretending they already knew the answer.', correct: false },
      { label: 'C', text: 'They change the subject to ask what you brought for lunch.', correct: false },
    ],
    hint: 'Your expertise makes everyone around you better and raises the entire bar.'
  },
  {
    id: 4,
    question: 'As of successfully completing your rigorous, highly stressful exam, what is your official, undeniable title?',
    subtitle: 'Security Protocol #4: Final Identity',
    options: [
      { label: 'A', text: 'Chief Coffee & Tea Degustation Director.', correct: false },
      { label: 'B', text: 'An ordinary employee navigating the corporate maze.', correct: false },
      { label: 'C', text: 'Triumphant Certified Subject Matter Expert (SME)! 🚀', correct: true },
    ],
    hint: 'Say it loud and say it proud!'
  }
];

export const CodebreakerVault: React.FC<Props> = ({
  pointsReward,
  badge,
  onComplete,
  onNextLevel,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [unlockedKeys, setUnlockedKeys] = useState<boolean[]>([false, false, false, false]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isError, setIsError] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [isWon, setIsWon] = useState(false);

  const riddle = RIDDLES[currentStep];

  const handleSelectOption = (index: number) => {
    if (selectedOption !== null || isWon) return;

    sounds.playClick();
    setSelectedOption(index);
    const chosen = riddle.options[index];

    if (chosen.correct) {
      sounds.playCoin();
      triggerMiniConfetti();

      const newKeys = [...unlockedKeys];
      newKeys[currentStep] = true;
      setUnlockedKeys(newKeys);

      setTimeout(() => {
        if (currentStep < RIDDLES.length - 1) {
          setCurrentStep((prev) => prev + 1);
          setSelectedOption(null);
          setShowHint(false);
        } else {
          setIsWon(true);
          triggerSuccessFireworks();
          onComplete(pointsReward, badge.id);
        }
      }, 1000);
    } else {
      sounds.playPop();
      setIsError(true);

      setTimeout(() => {
        setSelectedOption(null);
        setIsError(false);
      }, 1200);
    }
  };

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-8 max-w-4xl mx-auto w-full">
      
      {/* Title */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 font-semibold text-xs border border-indigo-500/30 mb-3">
          <span>Stage 3: The Codebreaker Vault</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mb-2">
          Decrypt the Wisdom Firewall
        </h2>
        <p className="text-sm text-slate-400 max-w-xl mx-auto">
          Verify your professional identity and core intuition to unlock the inner sanctum of SME leadership.
        </p>
      </div>

      {/* Security Keys Progress Bar */}
      <div className="flex items-center justify-center gap-3 sm:gap-6 w-full mb-8">
        {RIDDLES.map((r, i) => {
          const isUnlocked = unlockedKeys[i];
          const isCurrent = i === currentStep;

          return (
            <div
              key={r.id}
              onClick={() => {
                // If they want to revisit solved keys
                if (isUnlocked && !isWon) {
                  setCurrentStep(i);
                  setSelectedOption(null);
                }
              }}
              className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 border transition-all ${
                isUnlocked
                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300 shadow-lg shadow-emerald-950/40 cursor-pointer'
                  : isCurrent
                  ? 'bg-gradient-to-r from-indigo-900/60 to-purple-900/60 border-indigo-500 text-amber-300 shadow-xl scale-105 animate-pulse'
                  : 'bg-slate-900/60 border-slate-800 text-slate-500'
              }`}
            >
              {isUnlocked ? <ShieldCheck className="h-5 w-5 text-emerald-400 shrink-0" /> : <Lock className="h-5 w-5 shrink-0" />}
              <div className="hidden xs:flex flex-col text-left">
                <span className="text-[10px] font-heading font-bold uppercase tracking-wider opacity-80">Protocol #{r.id}</span>
                <span className="text-xs font-semibold">{isUnlocked ? 'Verified' : 'Locked'}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Riddle Box */}
      {!isWon && riddle && (
        <div className="w-full rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 p-6 sm:p-8 border border-slate-800 shadow-2xl relative overflow-hidden">
          
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Question Subtitle */}
          <div className="flex items-center justify-between mb-4">
            <span className="font-heading font-bold text-xs uppercase tracking-widest text-indigo-400 flex items-center gap-1.5">
              <Key className="h-4 w-4" /> {riddle.subtitle}
            </span>
            
            <button
              onClick={() => {
                sounds.playTwinkle();
                setShowHint(!showHint);
              }}
              className="flex items-center gap-1 text-xs text-rose-400 hover:text-rose-300 transition cursor-pointer"
            >
              <HelpCircle className="h-3.5 w-3.5" />
              <span>{showHint ? 'Hide Clue' : 'Need Clue?'}</span>
            </button>
          </div>

          {/* Question text */}
          <h3 className="font-heading text-xl sm:text-2xl font-black text-white mb-6 leading-snug">
            {riddle.question}
          </h3>

          {/* Hint Overlay */}
          {showHint && (
            <div className="mb-6 rounded-2xl bg-rose-500/10 border border-rose-500/20 p-4 text-xs font-medium text-rose-300 animate-in fade-in flex items-start gap-2">
              <Sparkles className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{riddle.hint}</span>
            </div>
          )}

          {/* Options List */}
          <div className="space-y-3">
            {riddle.options.map((option, index) => {
              const isSelected = selectedOption === index;
              const isCorrect = option.correct;

              let btnStyles = 'bg-slate-950/80 border-slate-800 text-slate-200 hover:border-slate-600 hover:bg-slate-900';
              if (isSelected) {
                if (isCorrect) {
                  btnStyles = 'bg-gradient-to-r from-emerald-950 to-slate-900 border-emerald-500 text-emerald-300 shadow-xl shadow-emerald-950';
                } else {
                  btnStyles = 'bg-rose-950/80 border-rose-500 text-rose-300 animate-shake';
                }
              }

              return (
                <button
                  key={option.label}
                  disabled={selectedOption !== null}
                  onClick={() => handleSelectOption(index)}
                  className={`group flex items-center justify-between w-full rounded-2xl p-4 border transition-all duration-200 cursor-pointer text-left ${btnStyles}`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`flex h-8 w-8 items-center justify-center rounded-xl font-heading font-black text-xs ${
                      isSelected && isCorrect ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 group-hover:bg-slate-700 group-hover:text-white'
                    }`}>
                      {option.label}
                    </span>
                    <span className="text-sm sm:text-base font-medium">{option.text}</span>
                  </div>

                  {isSelected && isCorrect && <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 ml-2 animate-bounce" />}
                  {isSelected && !isCorrect && <span className="text-rose-400 font-bold text-xs uppercase shrink-0 ml-2">Access Denied</span>}
                </button>
              );
            })}
          </div>

          {/* Error Message */}
          {isError && (
            <div className="mt-4 text-center text-xs font-semibold text-rose-400 animate-pulse">
              ⚠️ Incorrect logic detected. Resetting firewall security protocol...
            </div>
          )}

        </div>
      )}

      {/* Victory Modal */}
      {isWon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-slate-950/85 animate-in fade-in duration-300">
          <div className="relative max-w-lg w-full rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 p-8 border border-emerald-500/50 shadow-2xl shadow-emerald-950 text-center animate-gold-glow">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-indigo-500 to-amber-400 text-slate-950 shadow-xl mb-6">
              <ShieldCheck className="h-12 w-12" />
            </div>

            <span className="inline-block rounded-full bg-emerald-500/20 px-4 py-1 text-xs font-bold text-emerald-300 border border-emerald-500/30 mb-2">
              Stage 3 Conquered!
            </span>

            <h3 className="font-heading text-3xl font-extrabold text-white mb-3">
              Master Codebreaker SME! 🗝️
            </h3>

            <p className="text-sm text-slate-300 mb-6 leading-relaxed">
              Flawless logic and wonderful intuition, Rahma! You bypassed the wisdom firewall and claimed <span className="font-bold text-amber-400">+{pointsReward} Pts</span> plus the <span className="text-indigo-300 font-semibold">{badge.title}</span> trophy.
            </p>

            <div className="rounded-2xl bg-gradient-to-r from-rose-500/10 to-purple-500/10 border border-rose-500/20 p-4 mb-8 text-xs text-rose-300 font-medium italic text-left">
              💖 "It is sweet how effortlessly you conquer every challenge thrown your way. You are officially two steps away from the Grand Celebration gateway!"
            </div>

            <button
              onClick={() => {
                sounds.playSuccess();
                onNextLevel();
              }}
              className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-amber-500 py-4 font-heading text-base font-bold text-slate-950 shadow-xl hover:scale-105 transition cursor-pointer"
            >
              <span>Proceed to Stage 4</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
