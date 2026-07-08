import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Zap, RefreshCw, AlertTriangle, MessageSquare, Coffee, Gem, CheckCircle2 } from 'lucide-react';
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

type BugType = 'ticket' | 'ping' | 'meeting' | 'coffee' | 'gem';

interface GridCell {
  id: number;
  active: boolean;
  bugType?: BugType;
}

const BUG_CONFIGS: Record<BugType, { label: string; icon: React.ReactNode; bg: string; text: string; points: number }> = {
  ticket: {
    label: 'SEV-1 Ticket',
    icon: <AlertTriangle className="h-10 w-10 text-rose-400 animate-bounce" />,
    bg: 'from-rose-950/80 to-slate-900 border-rose-500',
    text: 'text-rose-300',
    points: 1
  },
  ping: {
    label: 'Surprise VP Ping',
    icon: <MessageSquare className="h-10 w-10 text-purple-400 animate-pulse" />,
    bg: 'from-purple-950/80 to-slate-900 border-purple-500',
    text: 'text-purple-300',
    points: 1
  },
  meeting: {
    label: 'Panic Sync',
    icon: <Zap className="h-10 w-10 text-amber-400 animate-spin" />,
    bg: 'from-amber-950/80 to-slate-900 border-amber-500',
    text: 'text-amber-300',
    points: 1
  },
  coffee: {
    label: 'Ice Cold Coffee',
    icon: <Coffee className="h-10 w-10 text-blue-400" />,
    bg: 'from-blue-950/80 to-slate-900 border-blue-500',
    text: 'text-blue-300',
    points: 1
  },
  gem: {
    label: 'Rose Supporter Gem',
    icon: <Gem className="h-10 w-10 text-emerald-400 animate-pulse-glow rounded-full" />,
    bg: 'from-emerald-950/90 via-slate-900 to-slate-900 border-emerald-400 shadow-lg shadow-emerald-500/20',
    text: 'text-emerald-300 font-bold',
    points: 3
  }
};

export const WhackAChallenge: React.FC<Props> = ({
  pointsReward,
  badge,
  onComplete,
  onNextLevel,
}) => {
  const [grid, setGrid] = useState<GridCell[]>(
    Array.from({ length: 9 }, (_, i) => ({ id: i, active: false }))
  );
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isWon, setIsWon] = useState(false);
  const [lastHitPos, setLastHitPos] = useState<{ x: number; y: number; label: string } | null>(null);

  const targetScore = 15;
  const gameIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timerIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const endGame = useCallback((won: boolean) => {
    if (gameIntervalRef.current) clearInterval(gameIntervalRef.current);
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    setIsPlaying(false);

    if (won && !isWon) {
      setIsWon(true);
      triggerSuccessFireworks();
      onComplete(pointsReward, badge.id);
    }
  }, [badge.id, isWon, onComplete, pointsReward]);

  // Bug popper loop
  useEffect(() => {
    if (!isPlaying) return;

    gameIntervalRef.current = setInterval(() => {
      setGrid((prev) => {
        // clear old
        const reset = prev.map((cell) => ({ ...cell, active: false }));
        // pick 1 or 2 new
        const activeCount = Math.random() > 0.6 ? 2 : 1;
        const newGrid = [...reset];

        for (let i = 0; i < activeCount; i++) {
          const randomIndex = Math.floor(Math.random() * 9);
          const bugTypes: BugType[] = ['ticket', 'ping', 'meeting', 'coffee', 'gem'];
          // 20% chance for gem
          const bugType = Math.random() < 0.2 ? 'gem' : bugTypes[Math.floor(Math.random() * 4)];
          newGrid[randomIndex] = { id: randomIndex, active: true, bugType };
        }

        return newGrid;
      });
    }, 800);

    timerIntervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          endGame(score >= targetScore);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (gameIntervalRef.current) clearInterval(gameIntervalRef.current);
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [isPlaying, score, targetScore, endGame]);

  // Check auto win if she reaches target early!
  useEffect(() => {
    if (score >= targetScore && isPlaying) {
      endGame(true);
    }
  }, [score, targetScore, isPlaying, endGame]);

  const startGame = () => {
    sounds.playClick();
    setIsWon(false);
    setScore(0);
    setTimeLeft(30);
    setIsPlaying(true);
    setLastHitPos(null);
  };

  const whack = (cell: GridCell, e: React.MouseEvent) => {
    if (!isPlaying || !cell.active || !cell.bugType) return;

    sounds.playPop();
    triggerMiniConfetti(e.clientX, e.clientY);

    const bugInfo = BUG_CONFIGS[cell.bugType];
    const pointsGained = bugInfo.points;

    setScore((prev) => prev + pointsGained);
    setLastHitPos({ x: e.clientX, y: e.clientY, label: `+${pointsGained} (${bugInfo.label})!` });

    // hide cell
    setGrid((prev) =>
      prev.map((c) => (c.id === cell.id ? { ...c, active: false } : c))
    );

    setTimeout(() => setLastHitPos(null), 800);
  };

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-8 max-w-5xl mx-auto w-full">
      
      {/* Floating combo text */}
      {lastHitPos && (
        <div
          className="fixed z-50 pointer-events-none font-heading font-black text-xl text-amber-300 animate-float drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
          style={{ left: lastHitPos.x - 40, top: lastHitPos.y - 40 }}
        >
          {lastHitPos.label}
        </div>
      )}

      {/* Title */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 font-semibold text-xs border border-rose-500/30 mb-3">
          <span>Stage 2: Work Challenge Whacker</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mb-2">
          Defeat the Work Bugs
        </h2>
        <p className="text-sm text-slate-400 max-w-xl mx-auto">
          High-severity tickets and surprise VP pings are popping up wild. Whack 15 of them to establish your absolute SME authority!
        </p>
      </div>

      {/* Control / Score Bar */}
      <div className="flex items-center justify-between w-full max-w-2xl mb-6 bg-slate-900/90 p-4 rounded-2xl border border-slate-800 shadow-xl">
        <div className="flex items-center gap-4 sm:gap-8 text-sm font-semibold text-slate-300">
          <div>
            Whacked: <span className="font-heading font-bold text-lg text-emerald-400">{score}</span> / {targetScore}
          </div>
          <div>
            Time Left: <span className="font-heading font-bold text-lg text-rose-400">{timeLeft}s</span>
          </div>
        </div>

        <div>
          {!isPlaying && !isWon ? (
            <button
              onClick={startGame}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 px-5 py-2 font-heading text-sm font-bold text-slate-950 transition hover:scale-105 active:scale-95 cursor-pointer shadow-lg shadow-rose-950/50"
            >
              <Zap className="h-4 w-4 fill-slate-950" /> Start Whacking!
            </button>
          ) : (
            <button
              onClick={startGame}
              className="flex items-center gap-1.5 rounded-xl bg-slate-800 border border-slate-700 px-3 py-1.5 text-xs font-bold text-slate-200 hover:bg-slate-700 transition cursor-pointer"
            >
              <RefreshCw className="h-4 w-4 text-slate-400" /> Reset
            </button>
          )}
        </div>
      </div>

      {/* Whack Grid */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full max-w-2xl mb-8 aspect-square">
        {grid.map((cell) => {
          const bug = cell.bugType ? BUG_CONFIGS[cell.bugType] : null;

          return (
            <div
              key={cell.id}
              onClick={(e) => whack(cell, e)}
              className={`relative flex flex-col items-center justify-center rounded-3xl border-2 transition-all duration-200 select-none overflow-hidden ${
                cell.active && bug
                  ? `bg-gradient-to-br ${bug.bg} cursor-pointer scale-[1.02] active:scale-95 shadow-xl`
                  : 'bg-slate-950/70 border-slate-800/80 shadow-inner'
              }`}
            >
              {/* Hole Background pattern */}
              <div className="absolute inset-4 rounded-2xl bg-slate-950/40 border border-slate-900 pointer-events-none" />

              {/* Emerging Bug */}
              {cell.active && bug && (
                <div className="relative z-10 flex flex-col items-center justify-center animate-in zoom-in-50 duration-150">
                  {bug.icon}
                  <span className={`mt-2 font-heading text-xs font-bold tracking-tight text-center ${bug.text} hidden xs:block`}>
                    {bug.label}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Time out Lose condition modal */}
      {!isPlaying && timeLeft === 0 && !isWon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-slate-950/85 animate-in fade-in">
          <div className="relative max-w-md w-full rounded-3xl bg-slate-900 p-8 border border-rose-500/40 text-center shadow-2xl shadow-rose-950">
            <AlertTriangle className="h-14 w-14 text-rose-500 mx-auto mb-4 animate-bounce" />
            <h3 className="font-heading text-2xl font-bold text-white mb-2">Time Ran Out!</h3>
            <p className="text-sm text-slate-300 mb-6">
              You whacked <span className="font-bold text-amber-400">{score}</span> urgent tasks out of {targetScore}. The workplace is frantic, but a true SME never gives up!
            </p>
            <button
              onClick={startGame}
              className="w-full rounded-2xl bg-gradient-to-r from-rose-500 to-amber-500 py-4 font-heading font-bold text-slate-950 shadow-lg hover:scale-105 transition cursor-pointer"
            >
              Try Again 🔄
            </button>
          </div>
        </div>
      )}

      {/* Victory Modal */}
      {isWon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-slate-950/85 animate-in fade-in duration-300">
          <div className="relative max-w-lg w-full rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 p-8 border border-emerald-500/50 shadow-2xl shadow-emerald-950 text-center animate-gold-glow">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-400 to-rose-500 text-slate-950 shadow-xl mb-6">
              <CheckCircle2 className="h-12 w-12" />
            </div>

            <span className="inline-block rounded-full bg-emerald-500/20 px-4 py-1 text-xs font-bold text-emerald-300 border border-emerald-500/30 mb-2">
              Stage 2 Conquered!
            </span>

            <h3 className="font-heading text-3xl font-extrabold text-white mb-3">
              Escalation Slayer SME! ⚡
            </h3>

            <p className="text-sm text-slate-300 mb-6 leading-relaxed">
              Incredible reflexes, Rahma! You eliminated the workplace chaos with total elegance. You earned <span className="font-bold text-amber-400">+{pointsReward} Pts</span> and unlocked the <span className="text-emerald-300 font-semibold">{badge.title}</span> trophy.
            </p>

            <div className="rounded-2xl bg-purple-500/10 border border-purple-500/20 p-4 mb-8 text-xs text-purple-300 font-medium italic text-left">
              ✨ "Someone has been noticing exactly how calm and beautiful you remain under extreme pressure. Let's move on to Stage 3!"
            </div>

            <button
              onClick={() => {
                sounds.playSuccess();
                onNextLevel();
              }}
              className="w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-amber-500 py-4 font-heading text-base font-bold text-slate-950 shadow-xl hover:scale-105 transition cursor-pointer"
            >
              Proceed to Stage 3 🚀
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
