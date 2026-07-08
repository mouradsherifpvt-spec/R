import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowLeft, ArrowRight, RefreshCw, Trophy, Crown, Sparkles } from 'lucide-react';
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

interface FallingItem {
  id: number;
  type: 'crown' | 'star' | 'gem' | 'flag';
  x: number; // percentage 5 to 90
  y: number; // percentage 0 to 100
  speed: number;
  icon: string;
  points: number;
}

export const CatchTheCrowns: React.FC<Props> = ({
  pointsReward,
  badge,
  onComplete,
  onNextLevel,
}) => {
  const [basketX, setBasketX] = useState(50); // percentage
  const [items, setItems] = useState<FallingItem[]>([]);
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isWon, setIsWon] = useState(false);
  const [lastFeedback, setLastFeedback] = useState<string | null>(null);

  const targetScore = 25;
  const gameAreaRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  const idCounterRef = useRef(0);

  const endGame = useCallback((won: boolean) => {
    setIsPlaying(false);
    if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);

    if (won && !isWon) {
      setIsWon(true);
      triggerSuccessFireworks();
      onComplete(pointsReward, badge.id);
    }
  }, [badge.id, isWon, onComplete, pointsReward]);

  // Handle mouse / touch movement
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isPlaying || !gameAreaRef.current) return;
    const rect = gameAreaRef.current.getBoundingClientRect();
    const relativeX = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const percentage = (relativeX / rect.width) * 100;
    setBasketX(Math.max(5, Math.min(95, percentage)));
  };

  // Keyboard support for left/right
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isPlaying) return;
      if (e.key === 'ArrowLeft') {
        setBasketX((prev) => Math.max(5, prev - 6));
      } else if (e.key === 'ArrowRight') {
        setBasketX((prev) => Math.min(95, prev + 6));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying]);

  // Spawn new items
  useEffect(() => {
    if (!isPlaying) return;

    const spawnInterval = setInterval(() => {
      idCounterRef.current += 1;
      const rand = Math.random();
      
      let type: 'crown' | 'star' | 'gem' | 'flag' = 'star';
      let icon = '⭐';
      let points = 1;
      let speed = Math.random() * 0.8 + 0.8;

      if (rand < 0.25) {
        type = 'crown';
        icon = '👑';
        points = 3;
        speed = 1.2;
      } else if (rand < 0.4) {
        type = 'gem';
        icon = '💎';
        points = 5;
        speed = 1.4;
      } else if (rand < 0.65) {
        type = 'flag';
        icon = '🚩';
        points = -2;
        speed = 1.1;
      }

      const newItem: FallingItem = {
        id: idCounterRef.current,
        type,
        x: Math.random() * 85 + 7,
        y: 0,
        speed,
        icon,
        points
      };

      setItems((prev) => [...prev, newItem]);
    }, 900);

    return () => clearInterval(spawnInterval);
  }, [isPlaying]);

  // Physics animation loop
  useEffect(() => {
    if (!isPlaying) return;

    const updateGame = () => {
      setItems((prev) => {
        let updatedScore = score;
        let showFeedback: string | null = null;

        const nextItems = prev
          .map((item) => {
            const nextY = item.y + item.speed;

            // Check collision with basket (around y = 85 to 95)
            if (nextY >= 82 && nextY <= 92) {
              const dist = Math.abs(item.x - basketX);
              // if within 12% width
              if (dist <= 12) {
                // Collision hit!
                if (item.points > 0) {
                  sounds.playCoin();
                  if (item.type === 'gem') triggerMiniConfetti();
                } else {
                  sounds.playPop();
                }

                updatedScore += item.points;
                showFeedback = item.points > 0 ? `+${item.points}` : `${item.points}`;
                return null; // remove item
              }
            }

            // Remove if fell off screen
            if (nextY > 100) return null;

            return { ...item, y: nextY };
          })
          .filter(Boolean) as FallingItem[];

        if (showFeedback) {
          setScore(Math.max(0, updatedScore));
          setLastFeedback(showFeedback);
          setTimeout(() => setLastFeedback(null), 600);

          if (updatedScore >= targetScore) {
            endGame(true);
          }
        }

        return nextItems;
      });

      animationFrameRef.current = requestAnimationFrame(updateGame);
    };

    animationFrameRef.current = requestAnimationFrame(updateGame);

    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [isPlaying, basketX, score, targetScore, endGame]);

  const startGame = () => {
    sounds.playClick();
    setIsWon(false);
    setScore(0);
    setItems([]);
    setIsPlaying(true);
  };

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-8 max-w-4xl mx-auto w-full">
      
      {/* Level Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 font-semibold text-xs border border-amber-500/30 mb-3">
          <span>Stage 4: Crowns of Expertise</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mb-2">
          Catch the Royal SME Laurels
        </h2>
        <p className="text-sm text-slate-400 max-w-xl mx-auto">
          Maneuver your velvet SME pillow to catch falling golden crowns and glowing rose gems while dodging exhausting burnout flags!
        </p>
      </div>

      {/* Control Bar */}
      <div className="flex items-center justify-between w-full max-w-2xl mb-4 bg-slate-900/90 p-4 rounded-2xl border border-slate-800 shadow-xl">
        <div className="flex items-center gap-6 text-sm font-semibold text-slate-300">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-amber-400" />
            <span>Laurels:</span>
            <span className="font-heading font-bold text-lg text-amber-400">{score}</span> / {targetScore}
          </div>
          {lastFeedback && (
            <span className={`font-heading font-black text-base animate-bounce ${
              lastFeedback.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'
            }`}>
              {lastFeedback}
            </span>
          )}
        </div>

        <div>
          {!isPlaying && !isWon ? (
            <button
              onClick={startGame}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-rose-500 px-5 py-2 font-heading text-sm font-bold text-slate-950 transition hover:scale-105 active:scale-95 cursor-pointer shadow-lg shadow-amber-500/20"
            >
              <Crown className="h-4 w-4 fill-slate-950" /> Start Catching!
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

      {/* Game Catching Box */}
      <div
        ref={gameAreaRef}
        onMouseMove={handleMouseMove}
        className="relative h-[420px] w-full max-w-2xl rounded-3xl bg-gradient-to-b from-slate-900/70 via-slate-950 to-slate-950 border-2 border-amber-500/30 shadow-2xl overflow-hidden cursor-crosshair touch-none"
      >
        {/* Background Decorative Emojis floating softly */}
        <div className="absolute inset-0 flex items-center justify-around opacity-10 pointer-events-none">
          <span className="text-8xl">👑</span>
          <span className="text-8xl">💎</span>
          <span className="text-8xl">🏆</span>
        </div>

        {/* Start Overlay if not playing */}
        {!isPlaying && !isWon && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-sm p-6 text-center">
            <Sparkles className="h-12 w-12 text-amber-400 mb-4 animate-pulse" />
            <h3 className="font-heading text-xl font-bold text-white mb-2">Move Your Mouse or Touch</h3>
            <p className="text-xs text-slate-300 max-w-md mb-6 leading-relaxed">
              Slide left and right to catch golden items. Rose Gems (💎) are worth +5 points! Burnout flags (🚩) deduct 2 points.
            </p>
            <button
              onClick={startGame}
              className="rounded-2xl bg-gradient-to-r from-amber-400 to-rose-500 px-8 py-4 font-heading font-bold text-slate-950 shadow-xl shadow-amber-500/20 hover:scale-105 transition cursor-pointer"
            >
              Ready, Set, Catch!
            </button>
          </div>
        )}

        {/* Falling Particles */}
        {items.map((item) => (
          <div
            key={item.id}
            className="absolute -translate-x-1/2 select-none text-3xl transition-transform animate-float"
            style={{ left: `${item.x}%`, top: `${item.y}%` }}
          >
            {item.icon}
          </div>
        ))}

        {/* Catcher Basket / Velvet Pillow */}
        <div
          className="absolute bottom-6 -translate-x-1/2 flex flex-col items-center pointer-events-none transition-all duration-75"
          style={{ left: `${basketX}%` }}
        >
          <div className="relative flex h-14 w-32 items-center justify-center rounded-2xl bg-gradient-to-r from-amber-500 via-rose-500 to-purple-600 p-1 shadow-2xl shadow-rose-500/40 animate-gold-glow">
            <div className="flex h-full w-full items-center justify-center rounded-xl bg-slate-950/80 text-amber-300 font-heading font-extrabold text-xs tracking-wider gap-1">
              <Crown className="h-4 w-4 fill-amber-400 animate-bounce" />
              <span>SME PILLOW</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Touch Navigation Keys */}
      {isPlaying && (
        <div className="flex items-center justify-center gap-6 mt-4 w-full max-w-xs sm:hidden">
          <button
            onClick={() => setBasketX((prev) => Math.max(5, prev - 15))}
            className="flex-1 flex h-14 items-center justify-center rounded-2xl bg-slate-800 border border-slate-700 active:bg-slate-700 text-white shadow-lg"
          >
            <ArrowLeft className="h-6 w-6" /> Move Left
          </button>
          <button
            onClick={() => setBasketX((prev) => Math.min(95, prev + 15))}
            className="flex-1 flex h-14 items-center justify-center rounded-2xl bg-slate-800 border border-slate-700 active:bg-slate-700 text-white shadow-lg"
          >
            Move Right <ArrowRight className="h-6 w-6" />
          </button>
        </div>
      )}

      {/* Victory Modal */}
      {isWon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-slate-950/85 animate-in fade-in duration-300">
          <div className="relative max-w-lg w-full rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 p-8 border border-emerald-500/50 shadow-2xl shadow-emerald-950 text-center animate-gold-glow">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-amber-400 to-rose-500 text-slate-950 shadow-xl mb-6">
              <Crown className="h-12 w-12 fill-slate-950" />
            </div>

            <span className="inline-block rounded-full bg-emerald-500/20 px-4 py-1 text-xs font-bold text-emerald-300 border border-emerald-500/30 mb-2">
              Stage 4 Conquered!
            </span>

            <h3 className="font-heading text-3xl font-extrabold text-white mb-3">
              Crown Collector SME! 👑
            </h3>

            <p className="text-sm text-slate-300 mb-6 leading-relaxed">
              Splendid agility, Rahma! You collected all your leadership laurels and earned <span className="font-bold text-amber-400">+{pointsReward} Pts</span> plus the <span className="text-amber-300 font-semibold">{badge.title}</span> trophy.
            </p>

            <div className="rounded-2xl bg-rose-500/10 border border-rose-500/20 p-4 mb-8 text-xs text-rose-300 font-medium italic text-left">
              💎 "Those rose gems look gorgeous in your basket. Let's head to the 5th and final portal before claiming your dream celebration!"
            </div>

            <button
              onClick={() => {
                sounds.playSuccess();
                onNextLevel();
              }}
              className="w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-amber-500 py-4 font-heading text-base font-bold text-slate-950 shadow-xl hover:scale-105 transition cursor-pointer"
            >
              Proceed to Stage 5 (Final Trial) 🚀
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
