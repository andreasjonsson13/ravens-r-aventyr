import type { ProgressState, LevelId } from '../types';
import { levels } from '../data/levels';

const PROGRESS_KEY = 'ravens-r-aventyr-progress';
const SETTINGS_KEY = 'ravens-r-aventyr-settings';
const CURRENT_VERSION = 1;

export function createInitialProgress(): ProgressState {
  const levelProgress: Record<string, { unlocked: boolean; exercises: Record<string, never>; completedCount: number; totalCount: number }> = {};
  for (const level of levels) {
    levelProgress[level.id] = {
      unlocked: level.unlockCondition === null,
      exercises: {},
      completedCount: 0,
      totalCount: level.exercises.length,
    };
  }

  return {
    version: CURRENT_VERSION,
    stars: 0,
    trophies: [],
    levels: levelProgress as ProgressState['levels'],
    totalSessionsCompleted: 0,
    lastPlayDate: null,
    consecutiveDays: 0,
  };
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw);
    if (parsed.version !== CURRENT_VERSION) {
      return createInitialProgress();
    }
    return parsed;
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(state: ProgressState): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(state));
  } catch {
    // localStorage full or unavailable
  }
}

export function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { volume: 0.8, micSensitivity: 'medium' as const, autoAdvance: true };
    return JSON.parse(raw);
  } catch {
    return { volume: 0.8, micSensitivity: 'medium' as const, autoAdvance: true };
  }
}

export function saveSettings(settings: unknown): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // localStorage full or unavailable
  }
}

export function isLevelUnlockable(levelId: LevelId, progress: ProgressState): boolean {
  const level = levels.find((l) => l.id === levelId);
  if (!level || !level.unlockCondition) return true;
  const requiredLevel = progress.levels[level.unlockCondition.levelId];
  return requiredLevel.completedCount >= level.unlockCondition.minCompleted;
}
