import React, { useState, useEffect } from 'react';
import { Award, RefreshCw, Eye, Sparkles } from 'lucide-react';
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

interface Card {
  id: number;
  content: string;
  label: string;
  isFlipped: boolean;
  isMatched: boolean;
}

const MEMORY_ITEMS = [
  { content: '📚', label: 'Policy Bible' },
  { content: '☕', label: 'Late Night Coffee' },
  { content: '🚀', label: 'Escalation Slayer' },
  { content: '🤝', label: 'Team Lifesaver' },
  { content: '👑', label: 'Official SME Crown' },
  { content: '💖', label: 'Your Secret #1 Fan' }, // subtle romantic hint
];

export const MemoryMatrix: React.FC<Props> = ({
  pointsReward,
  badge,
  onComplete,
  onNextLevel,
}) => {
  const [cards, setCards] = useState<Card[]>([]);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isWon, setIsWon] = useState(false);
  const [isPeeking, setIsPeeking] = useState(false);

  // Initialize deck
  const initializeGame = () => {
    setIsWon(false);
    setMoves(0);
    setSelectedIndices([]);

    const duplicated = [...MEMORY_ITEMS, ...MEMORY_ITEMS];
    const shuffled = duplicated
      .map((item, index) => ({
        id: index,
        content: item.content,
        label: item.label,
        isFlipped: false,
        isMatched: false,
      }))
      .sort(() => Math.random() - 0.5);

    setCards(shuffled);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  // Handle Card Click
  const handleCardClick = (index: number) => {
    if (isPeeking || isWon) return;
    if (cards[index].isFlipped || cards[index].isMatched) return;
    if (selectedIndices.length === 2) return;

    sounds.playClick();
    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);

    const newSelected = [...selectedIndices, index];
    setSelectedIndices(newSelected);

    if (newSelected.length === 2) {
      setMoves((prev) => prev + 1);
      const [firstIdx, secondIdx] = newSelected;

      if (cards[firstIdx].content === cards[secondIdx].content) {
        // Correct Match
        sounds.playCoin();
        triggerMiniConfetti();

        setTimeout(() => {
          setCards((prev) =>
            prev.map((c, i) =>
              i === firstIdx || i === secondIdx ? { ...c, isMatched: true } : c
            )
          );
          setSelectedIndices([]);
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c, i) =>
              i === firstIdx || i === secondIdx ? { ...c, isFlipped: false } : c
            )
          );
          setSelectedIndices([]);
        }, 1000);
      }
    }
  };

  // Check Win condition
  useEffect(() => {
    if (cards.length > 0 && cards.every((c) => c.isMatched)) {
      if (!isWon) {
        setIsWon(true);
        triggerSuccessFireworks();
        onComplete(pointsReward, badge.id);
      }
    }
  }, [cards, isWon, onComplete, pointsReward, badge.id]);

  // Peek capability
  const handlePeek = () => {
    sounds.playTwinkle();
    setIsPeeking(true);
    setCards((prev) => prev.map((c) => ({ ...c, isFlipped: true })));

    setTimeout(() => {
      setCards((prev) =>
        prev.map((c) => ({ ...c, isFlipped: c.isMatched ? true : false }))
      );
      setIsPeeking(false);
    }, 2000);
  };

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-8 max-w-5xl mx-auto w-full">
      
      {/* Level Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 font-semibold text-xs border border-purple-500/30 mb-3">
          <span>Stage 1: The SME Memory Matrix</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mb-2">
          Match the Milestones
        </h2>
        <p className="text-sm text-slate-400 max-w-xl mx-auto">
          Flip pairs of professional SME tasks and discover who has been secretly cheering for your late-night perseverance!
        </p>
      </div>

      {/* Game Bar / Stats */}
      <div className="flex items-center justify-between w-full max-w-3xl mb-6 bg-slate-900/80 p-4 rounded-2xl border border-slate-800 shadow-lg">
        <div className="flex items-center gap-6 text-sm font-semibold text-slate-300">
          <div>
            Moves: <span className="text-amber-400 font-heading font-bold text-base">{moves}</span>
          </div>
          <div>
            Matches: <span className="text-emerald-400 font-heading font-bold text-base">
              {cards.filter((c) => c.isMatched).length / 2} / 6
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePeek}
            disabled={isPeeking || isWon}
            className="flex items-center gap-1.5 rounded-xl bg-indigo-600/20 border border-indigo-500/30 px-3 py-1.5 text-xs font-bold text-indigo-300 hover:bg-indigo-600/40 transition active:scale-95 disabled:opacity-50 cursor-pointer"
            title="Peek at all cards for 2 seconds"
          >
            <Eye className="h-4 w-4" />
            <span className="hidden xs:inline">SME Vision (Peek)</span>
          </button>
          
          <button
            onClick={() => {
              sounds.playClick();
              initializeGame();
            }}
            className="flex items-center gap-1.5 rounded-xl bg-slate-800 border border-slate-700 px-3 py-1.5 text-xs font-bold text-slate-200 hover:bg-slate-700 transition active:scale-95 cursor-pointer"
            title="Restart Game"
          >
            <RefreshCw className="h-4 w-4 text-slate-400" />
            <span className="hidden xs:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4 w-full max-w-3xl mb-8">
        {cards.map((card, index) => {
          const isActive = card.isFlipped || card.isMatched || isPeeking;

          return (
            <div
              key={card.id}
              onClick={() => handleCardClick(index)}
              className={`group perspective-1000 relative h-32 sm:h-36 w-full cursor-pointer transition-all duration-300 ${
                isWon ? 'hover:scale-100' : 'hover:scale-[1.03] active:scale-95'
              }`}
            >
              <div
                className={`absolute inset-0 rounded-2xl transition-all duration-500 transform-style-3d shadow-xl ${
                  isActive ? 'rotate-y-180' : ''
                }`}
                style={{
                  transformStyle: 'preserve-3d',
                  transform: isActive ? 'rotateY(180deg)' : 'rotateY(0deg)',
                }}
              >
                {/* Back of Card (Hidden state) */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-slate-700 p-2 shadow-inner group-hover:border-rose-500/50"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <Sparkles className="h-8 w-8 text-rose-500/40 group-hover:text-amber-400 transition-colors" />
                  <span className="mt-2 text-[10px] font-heading font-bold tracking-wider text-slate-500 uppercase">
                    Rahma SME
                  </span>
                </div>

                {/* Front of Card (Revealed state) */}
                <div
                  className={`absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 p-2 text-center transition-all shadow-lg ${
                    card.isMatched
                      ? 'bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-900 border-emerald-500/60 shadow-emerald-500/10'
                      : 'bg-gradient-to-br from-rose-950/40 via-purple-950/40 to-slate-900 border-rose-500/40'
                  }`}
                  style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                  <span className="text-4xl sm:text-5xl animate-float">{card.content}</span>
                  <span className="mt-2 font-heading text-xs font-bold text-slate-200 line-clamp-1">
                    {card.label}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Victory Modal Overlay */}
      {isWon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-slate-950/85 animate-in fade-in duration-300">
          <div className="relative max-w-lg w-full rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 p-8 border border-emerald-500/50 shadow-2xl shadow-emerald-950 text-center animate-gold-glow">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-400 to-amber-400 text-slate-950 shadow-xl mb-6">
              <Award className="h-10 w-10" />
            </div>

            <span className="inline-block rounded-full bg-emerald-500/20 px-4 py-1 text-xs font-bold text-emerald-300 border border-emerald-500/30 mb-2">
              Stage 1 Conquered!
            </span>

            <h3 className="font-heading text-3xl font-extrabold text-white mb-3">
              Memory Master SME! 🧠
            </h3>

            <p className="text-sm text-slate-300 mb-6 leading-relaxed">
              Fantastic memory, Rahma! You matched every single milestone and earned <span className="font-bold text-amber-400">+{pointsReward} Pts</span> plus the <span className="text-purple-300 font-semibold">{badge.title}</span> badge.
            </p>

            <div className="rounded-2xl bg-rose-500/10 border border-rose-500/20 p-4 mb-8 text-xs text-rose-300 font-medium italic text-left">
              💖 "You hold so many complex workplace guidelines in your head effortlessly. It’s no wonder someone admires you so deeply!"
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  sounds.playSuccess();
                  onNextLevel();
                }}
                className="flex-1 rounded-2xl bg-gradient-to-r from-emerald-500 to-amber-500 py-4 font-heading text-base font-bold text-slate-950 shadow-xl shadow-emerald-500/20 hover:scale-105 transition cursor-pointer"
              >
                Proceed to Stage 2 🚀
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
