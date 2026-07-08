import { LevelInfo } from '../types';

export const LEVELS: LevelInfo[] = [
  {
    id: 'level1',
    stageNumber: 1,
    title: 'The SME Memory Matrix',
    gameType: 'Card Matcher',
    description: 'A true SME must maintain perfect memory amidst chaos. Match the essential core elements of Rahma’s legendary journey.',
    challengeText: 'Uncover all 6 matching pairs of SME milestones and secret superpowers.',
    romanticHint: 'Notice the ‘Secret Supporter’ card? Someone has been quietly admiring your tireless late-night study sessions all along.',
    pointsReward: 250,
    unlockedBadge: {
      id: 'badge_memory',
      title: 'Memory Master SME',
      description: 'Flawlessly mapped the SME database in her mind.',
      icon: '🧠',
      unlocked: false
    }
  },
  {
    id: 'level2',
    stageNumber: 2,
    title: 'Work Challenge Whacker',
    gameType: 'Arcade Whack-a-Bug',
    description: 'The workflow is constantly interrupted by urgent pings, tricky questions, and surprise escalations. Show off your lightning-fast SME reflexes!',
    challengeText: 'Whack 15 urgent work bugs and sticky issues before the 30-second timer expires.',
    romanticHint: 'Even when the escalations come flying, you handle them with an undeniable charm that catches someone special’s eye.',
    pointsReward: 350,
    unlockedBadge: {
      id: 'badge_whacker',
      title: 'Escalation Slayer',
      description: 'Defeated 15 critical workplace bugs with absolute precision.',
      icon: '⚡',
      unlocked: false
    }
  },
  {
    id: 'level3',
    stageNumber: 3,
    title: 'The Codebreaker Vault',
    gameType: 'Logic Riddle Lock',
    description: 'Only an official SME can decipher the secret core logic of the company’s deepest wisdom. Crack the 4 encrypted riddles of Rahma’s success.',
    challengeText: 'Answer 4 clever logic riddles to bypass the ultimate SME firewall.',
    romanticHint: 'One of the encrypted clues reveals exactly who your biggest fan in the universe is. Spoiler: They want to plan your perfect celebration.',
    pointsReward: 450,
    unlockedBadge: {
      id: 'badge_codebreaker',
      title: 'Master Codebreaker',
      description: 'Unlocked the secret company vault with brilliant deduction.',
      icon: '🗝️',
      unlocked: false
    }
  },
  {
    id: 'level4',
    stageNumber: 4,
    title: 'Crowns of Expertise',
    gameType: 'Falling Arcade Catcher',
    description: 'Now that you passed the test, golden SME crowns and expertise stars are raining down from leadership! Collect your well-deserved laurels.',
    challengeText: 'Catch 20 points worth of golden crowns and glowing gems while dodging red burnout alerts.',
    romanticHint: 'Among the falling stars, look out for the glowing rose gems—sent directly from someone who thinks you deserve the royal treatment.',
    pointsReward: 500,
    unlockedBadge: {
      id: 'badge_catcher',
      title: 'Crown Collector',
      description: 'Gathered the royal laurels of Subject Matter Expertise.',
      icon: '👑',
      unlocked: false
    }
  },
  {
    id: 'level5',
    stageNumber: 5,
    title: 'The Ultimate Royal Portal',
    gameType: 'Seal Breaker',
    description: 'The final gateway to your official Celebration Pass. Four legendary seals stand between you and your VIP WhatsApp reward.',
    challengeText: 'Unlock the 4 Seals of Triumph by attesting to the immense perseverance, smarts, and heart you poured into your test.',
    romanticHint: 'The final seal resonates with a promise: Once you pass this door, someone will take 100% of the effort off your shoulders.',
    pointsReward: 600,
    unlockedBadge: {
      id: 'badge_portal',
      title: 'VIP Royal SME',
      description: 'Conquered every single trial and claimed her rightful seat of honor.',
      icon: '🌟',
      unlocked: false
    }
  }
];
