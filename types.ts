export type GameStage = 
  | 'welcome' 
  | 'map' 
  | 'level1' 
  | 'level2' 
  | 'level3' 
  | 'level4' 
  | 'level5' 
  | 'celebration';

export type LevelId = 'level1' | 'level2' | 'level3' | 'level4' | 'level5';

export interface LevelInfo {
  id: LevelId;
  stageNumber: number;
  title: string;
  gameType: string;
  description: string;
  challengeText: string;
  romanticHint: string;
  pointsReward: number;
  unlockedBadge: Achievement;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  timestamp?: string;
}

export interface UserStats {
  points: number;
  randomConfettiClicks: number;
  completedLevels: LevelId[];
  unlockedAchievements: string[];
  startTime: number;
}

export interface CelebrationIdea {
  title: string;
  category: 'Dinner & Fine Dining' | 'Sweet Escapes & Travel' | 'Cozy & Romantic Relax' | 'Adrenaline & Fun' | 'Wildcard Custom';
  description: string;
  locationPreference?: string;
  dateNotes?: string;
}
