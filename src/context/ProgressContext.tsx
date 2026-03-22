import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { ProgressState, ProgressAction, Trophy } from '../types';
import { loadProgress, saveProgress, isLevelUnlockable, createInitialProgress } from '../utils/storage';
import { levels } from '../data/levels';

function progressReducer(state: ProgressState, action: ProgressAction): ProgressState {
  switch (action.type) {
    case 'COMPLETE_EXERCISE': {
      const { levelId, exerciseId, method, stars } = action;
      const level = state.levels[levelId];
      const existing = level.exercises[exerciseId];
      const alreadyCompleted = existing?.completed;
      const newStars = Math.max(existing?.starsEarned ?? 0, stars);
      const starsDelta = newStars - (existing?.starsEarned ?? 0);

      const newState: ProgressState = {
        ...state,
        stars: state.stars + starsDelta,
        levels: {
          ...state.levels,
          [levelId]: {
            ...level,
            completedCount: alreadyCompleted ? level.completedCount : level.completedCount + 1,
            exercises: {
              ...level.exercises,
              [exerciseId]: {
                completed: true,
                attempts: (existing?.attempts ?? 0) + 1,
                bestResult: existing?.bestResult === 'speech' ? 'speech' : method,
                starsEarned: newStars,
                lastAttemptDate: new Date().toISOString().split('T')[0],
              },
            },
          },
        },
      };

      // Check if any new levels should be unlocked
      for (const lvl of levels) {
        if (!newState.levels[lvl.id].unlocked && isLevelUnlockable(lvl.id, newState)) {
          newState.levels[lvl.id] = { ...newState.levels[lvl.id], unlocked: true };
        }
      }

      // Update consecutive days
      const today = new Date().toISOString().split('T')[0];
      if (state.lastPlayDate !== today) {
        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
        newState.consecutiveDays = state.lastPlayDate === yesterday ? state.consecutiveDays + 1 : 1;
        newState.lastPlayDate = today;
      }

      return newState;
    }

    case 'UNLOCK_LEVEL': {
      return {
        ...state,
        levels: {
          ...state.levels,
          [action.levelId]: { ...state.levels[action.levelId], unlocked: true },
        },
      };
    }

    case 'UNLOCK_ALL': {
      const newLevels = { ...state.levels };
      for (const key of Object.keys(newLevels)) {
        newLevels[key as keyof typeof newLevels] = {
          ...newLevels[key as keyof typeof newLevels],
          unlocked: true,
        };
      }
      return { ...state, levels: newLevels };
    }

    case 'AWARD_TROPHY': {
      if (state.trophies.some((t) => t.id === action.trophy.id)) return state;
      return {
        ...state,
        trophies: [...state.trophies, action.trophy],
      };
    }

    case 'START_SESSION': {
      return {
        ...state,
        totalSessionsCompleted: state.totalSessionsCompleted + 1,
      };
    }

    case 'RESET_ALL': {
      return createInitialProgress();
    }

    default:
      return state;
  }
}

// Trophy definitions
const trophyDefinitions: Array<{ id: string; name: string; emoji: string; check: (s: ProgressState) => boolean }> = [
  { id: 'first-exercise', name: 'Första övningen!', emoji: '🌟', check: (s) => Object.values(s.levels).some((l) => l.completedCount > 0) },
  { id: 'listener', name: 'Lyssnarmästare', emoji: '👂', check: (s) => s.levels.listening.completedCount >= s.levels.listening.totalCount },
  { id: 'tongue-pro', name: 'Tungexpert', emoji: '👅', check: (s) => s.levels.motor.completedCount >= s.levels.motor.totalCount },
  { id: 'r-master', name: 'R-mästare', emoji: '🦊', check: (s) => s.levels.isolation.completedCount >= s.levels.isolation.totalCount },
  { id: 'syllable-star', name: 'Stavelsestjärna', emoji: '🎵', check: (s) => s.levels.syllables.completedCount >= s.levels.syllables.totalCount },
  { id: 'word-wizard', name: 'Ordtrollkarl', emoji: '📖', check: (s) => s.levels.words.completedCount >= s.levels.words.totalCount },
  { id: 'phrase-champion', name: 'Meningschampion', emoji: '🏆', check: (s) => s.levels.phrases.completedCount >= s.levels.phrases.totalCount },
  { id: 'star-25', name: 'Stjärnsamlare', emoji: '⭐', check: (s) => s.stars >= 25 },
  { id: 'star-50', name: 'Superstjärna', emoji: '🌠', check: (s) => s.stars >= 50 },
  { id: 'streak-3', name: 'Tre dagar i rad!', emoji: '🔥', check: (s) => s.consecutiveDays >= 3 },
];

interface ProgressContextValue {
  state: ProgressState;
  dispatch: React.Dispatch<ProgressAction>;
  checkTrophies: () => Trophy | null;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(progressReducer, null, loadProgress);

  useEffect(() => {
    saveProgress(state);
  }, [state]);

  const checkTrophies = (): Trophy | null => {
    for (const def of trophyDefinitions) {
      if (!state.trophies.some((t) => t.id === def.id) && def.check(state)) {
        const trophy: Trophy = {
          id: def.id,
          name: def.name,
          emoji: def.emoji,
          earnedDate: new Date().toISOString().split('T')[0],
        };
        dispatch({ type: 'AWARD_TROPHY', trophy });
        return trophy;
      }
    }
    return null;
  };

  return (
    <ProgressContext.Provider value={{ state, dispatch, checkTrophies }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
