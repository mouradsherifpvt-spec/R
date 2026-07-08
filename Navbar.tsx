import React from 'react';
import { Trophy, Map, Crown, Music, VolumeX } from 'lucide-react';
import { GameStage, UserStats } from '../types';
import { sounds } from '../utils/audio';

interface Props {
  currentStage: GameStage;
  stats: UserStats;
  onNavigateMap: () => void;
  onOpenAchievements: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const Navbar: React.FC<Props> = ({
  currentStage,
  stats,
  onNavigateMap,
  onOpenAchievements,
  soundEnabled,
  onToggleSound,
}) => {
  const getRankName = () => {
    const totalCompleted = stats.completedLevels.length;
    if (totalCompleted === 5) return '👑 Grand Royal SME';
    if (totalCompleted >= 4) return '🌟 Elite Senior SME';
    if (totalCompleted >= 2) return '🚀 Advanced SME';
    if (totalCompleted >= 1) return '⚡ Certified SME';
    return '🌱 Rising SME Candidate';
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-xl transition-all">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        
        {/* Brand / Title */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 via-purple-600 to-indigo-600 shadow-lg shadow-rose-950 p-0.5">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-slate-950">
              <Crown className="h-5 w-5 text-amber-400 animate-pulse" />
            </div>
          </div>
          <div>
            <h1 className="font-heading text-lg font-bold tracking-tight text-white flex items-center gap-2">
              <span>Rahma</span>
              <span className="hidden sm:inline-block rounded-md bg-rose-500/20 px-2 py-0.5 text-xs font-semibold text-rose-300 border border-rose-500/30">
                {getRankName()}
              </span>
            </h1>
            <p className="text-xs text-slate-400 hidden sm:block">
              SME Royal Celebration Odyssey 🎉
            </p>
          </div>
        </div>

        {/* Live stats & Controls */}
        <div className="flex items-center gap-2 sm:gap-4">
          
          {/* Points indicator */}
          <div className="flex items-center gap-2 rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-1.5 shadow-inner">
            <span className="text-base sm:text-lg">💎</span>
            <div className="flex flex-col text-left">
              <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400">Expertise Points</span>
              <span className="font-heading text-sm sm:text-base font-bold text-amber-400">{stats.points.toLocaleString()}</span>
            </div>
          </div>

          {/* Achievements button */}
          <button
            onClick={onOpenAchievements}
            className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-900/40 to-indigo-900/40 border border-purple-500/30 px-3 py-1.5 text-sm font-semibold text-purple-200 transition-all hover:bg-purple-900/60 hover:border-purple-500/50 hover:scale-105 active:scale-95 cursor-pointer shadow-md"
            title="View Unlocked SME Trophies"
          >
            <Trophy className="h-4 w-4 text-amber-400 group-hover:rotate-12 transition-transform" />
            <span className="hidden md:inline">Trophies</span>
            <span className="rounded-full bg-purple-500/30 px-2 py-0.2 text-xs font-bold text-purple-300">
              {stats.unlockedAchievements.length}/5
            </span>
          </button>

          {/* Map Return Button */}
          {currentStage !== 'welcome' && currentStage !== 'map' && currentStage !== 'celebration' && (
            <button
              onClick={() => {
                sounds.playClick();
                onNavigateMap();
              }}
              className="flex items-center gap-1.5 rounded-xl bg-slate-800/80 border border-slate-700 px-3 py-1.5 text-sm font-semibold text-slate-200 transition hover:bg-slate-700 hover:text-white hover:scale-105 active:scale-95 cursor-pointer shadow-md"
            >
              <Map className="h-4 w-4 text-rose-400" />
              <span className="hidden xs:inline">Level Map</span>
            </button>
          )}

          {/* Audio toggle */}
          <button
            onClick={() => {
              sounds.playClick();
              onToggleSound();
            }}
            className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-all cursor-pointer ${
              soundEnabled
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20'
                : 'bg-slate-800/50 border-slate-700 text-slate-500 hover:bg-slate-800'
            }`}
            title={soundEnabled ? 'Disable Sound Effects' : 'Enable Sound Effects'}
          >
            {soundEnabled ? <Music className="h-4 w-4 animate-pulse" /> : <VolumeX className="h-4 w-4" />}
          </button>
        </div>

      </div>
    </header>
  );
};
