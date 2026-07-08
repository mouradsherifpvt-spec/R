import { useState } from 'react';
import { GameStage, LevelId, UserStats } from './types';
import { Navbar } from './components/Navbar';
import { WelcomeScreen } from './components/WelcomeScreen';
import { LevelMap } from './components/LevelMap';
import { MemoryMatrix } from './components/games/MemoryMatrix';
import { WhackAChallenge } from './components/games/WhackAChallenge';
import { CodebreakerVault } from './components/games/CodebreakerVault';
import { CatchTheCrowns } from './components/games/CatchTheCrowns';
import { BossRiddle } from './components/games/BossRiddle';
import { CelebrationPage } from './components/CelebrationPage';
import { ConfettiListener } from './components/ConfettiListener';
import { AchievementsModal } from './components/AchievementsModal';
import { LEVELS } from './data/levels';
import { sounds } from './utils/audio';

export default function App() {
  const [stage, setStage] = useState<GameStage>('welcome');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isAchievementsOpen, setIsAchievementsOpen] = useState(false);

  const [stats, setStats] = useState<UserStats>({
    points: 0,
    randomConfettiClicks: 0,
    completedLevels: [],
    unlockedAchievements: [],
    startTime: Date.now(),
  });

  const handleStartGame = () => {
    setStage('map');
  };

  const handleLevelComplete = (pointsReward: number, badgeId: string) => {
    setStats((prev) => {
      const isNewBadge = !prev.unlockedAchievements.includes(badgeId);
      const levelObj = LEVELS.find((l) => l.unlockedBadge.id === badgeId);
      const isNewLevel = levelObj && !prev.completedLevels.includes(levelObj.id);

      return {
        ...prev,
        points: isNewBadge ? prev.points + pointsReward : prev.points,
        unlockedAchievements: isNewBadge ? [...prev.unlockedAchievements, badgeId] : prev.unlockedAchievements,
        completedLevels: isNewLevel ? [...prev.completedLevels, levelObj.id] : prev.completedLevels,
      };
    });
  };

  const handleConfettiClick = () => {
    setStats((prev) => ({ ...prev, randomConfettiClicks: prev.randomConfettiClicks + 1 }));
  };

  const handleToggleSound = () => {
    sounds.enabled = !soundEnabled;
    setSoundEnabled(!soundEnabled);
  };

  const navigateToLevel = (id: LevelId) => {
    setStage(id);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif] selection:bg-rose-500 selection:text-white">
      
      {/* Global Navbar */}
      <Navbar
        currentStage={stage}
        stats={stats}
        onNavigateMap={() => setStage('map')}
        onOpenAchievements={() => {
          sounds.playTwinkle();
          setIsAchievementsOpen(true);
        }}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />

      {/* Main interactive screen content */}
      <main className="flex flex-1 flex-col relative pb-20">
        {stage === 'welcome' && (
          <WelcomeScreen onStart={handleStartGame} />
        )}

        {stage === 'map' && (
          <LevelMap
            stats={stats}
            onSelectLevel={navigateToLevel}
            onDirectToCelebration={() => setStage('celebration')}
          />
        )}

        {stage === 'level1' && (
          <MemoryMatrix
            levelId="level1"
            pointsReward={LEVELS[0].pointsReward}
            badge={LEVELS[0].unlockedBadge}
            onComplete={handleLevelComplete}
            onNextLevel={() => setStage('level2')}
          />
        )}

        {stage === 'level2' && (
          <WhackAChallenge
            levelId="level2"
            pointsReward={LEVELS[1].pointsReward}
            badge={LEVELS[1].unlockedBadge}
            onComplete={handleLevelComplete}
            onNextLevel={() => setStage('level3')}
          />
        )}

        {stage === 'level3' && (
          <CodebreakerVault
            levelId="level3"
            pointsReward={LEVELS[2].pointsReward}
            badge={LEVELS[2].unlockedBadge}
            onComplete={handleLevelComplete}
            onNextLevel={() => setStage('level4')}
          />
        )}

        {stage === 'level4' && (
          <CatchTheCrowns
            levelId="level4"
            pointsReward={LEVELS[3].pointsReward}
            badge={LEVELS[3].unlockedBadge}
            onComplete={handleLevelComplete}
            onNextLevel={() => setStage('level5')}
          />
        )}

        {stage === 'level5' && (
          <BossRiddle
            levelId="level5"
            pointsReward={LEVELS[4].pointsReward}
            badge={LEVELS[4].unlockedBadge}
            onComplete={handleLevelComplete}
            onGoCelebration={() => setStage('celebration')}
          />
        )}

        {stage === 'celebration' && (
          <CelebrationPage
            stats={stats}
          />
        )}
      </main>

      {/* Global interactive surprise confetti listener & sparkle trigger button */}
      <ConfettiListener onConfettiClick={handleConfettiClick} />

      {/* Drawer / Dialog showing earned trophies */}
      <AchievementsModal
        isOpen={isAchievementsOpen}
        onClose={() => setIsAchievementsOpen(false)}
        stats={stats}
      />

    </div>
  );
}
