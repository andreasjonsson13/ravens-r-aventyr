export type LevelId = 'listening' | 'motor' | 'isolation' | 'syllables' | 'words' | 'phrases';

export type ExerciseType = 'listening' | 'listening-pick' | 'motor' | 'isolation' | 'syllable' | 'word' | 'phrase';

export type FoxMood = 'idle' | 'listening' | 'happy' | 'encouraging' | 'celebrating';

export type CompletionMethod = 'speech' | 'parent-approved';

export interface Level {
  id: LevelId;
  order: number;
  name: string;
  subtitle: string;
  emoji: string;
  theme: { bg: string; accent: string };
  unlockCondition: { levelId: LevelId; minCompleted: number } | null;
  exercises: Exercise[];
}

export interface Exercise {
  id: string;
  name: string;
  description: string;
  type: ExerciseType;
  target?: string;
  targets?: string[];
  imageEmoji?: string;
  instruction: string;
}

export interface ExerciseProgress {
  completed: boolean;
  attempts: number;
  bestResult: CompletionMethod | null;
  starsEarned: number;
  lastAttemptDate: string | null;
}

export interface LevelProgress {
  unlocked: boolean;
  exercises: Record<string, ExerciseProgress>;
  completedCount: number;
  totalCount: number;
}

export interface Trophy {
  id: string;
  name: string;
  emoji: string;
  earnedDate: string;
}

export interface ProgressState {
  version: number;
  stars: number;
  trophies: Trophy[];
  levels: Record<LevelId, LevelProgress>;
  totalSessionsCompleted: number;
  lastPlayDate: string | null;
  consecutiveDays: number;
}

export interface Settings {
  volume: number;
  micSensitivity: 'low' | 'medium' | 'high';
  autoAdvance: boolean;
}

export type ViewName =
  | 'home'
  | 'level-map'
  | 'exercise'
  | 'trophy-room'
  | 'parent-settings';

export interface NavigationState {
  view: ViewName;
  levelId?: LevelId;
  exerciseId?: string;
}

export type ProgressAction =
  | { type: 'COMPLETE_EXERCISE'; levelId: LevelId; exerciseId: string; method: CompletionMethod; stars: number }
  | { type: 'UNLOCK_LEVEL'; levelId: LevelId }
  | { type: 'AWARD_TROPHY'; trophy: Trophy }
  | { type: 'START_SESSION' }
  | { type: 'UNLOCK_ALL' }
  | { type: 'RESET_ALL' };
