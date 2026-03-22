import type { ExerciseType } from '../types';

export interface ScoringResult {
  passed: boolean;
  stars: number;
  confidence: number;
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
  }
  return dp[m][n];
}

function normalize(s: string): string {
  return s.toLowerCase().trim().replace(/[.,!?]/g, '');
}

export function scoreAttempt(
  target: string,
  transcript: string,
  exerciseType: ExerciseType,
  confidence: number
): ScoringResult {
  const t = normalize(target);
  const tr = normalize(transcript);

  switch (exerciseType) {
    case 'isolation': {
      // Check for any R-like sound in transcript
      const hasR = /r/.test(tr);
      if (hasR) {
        const stars = confidence > 0.75 ? 3 : confidence > 0.5 ? 2 : 1;
        return { passed: true, stars, confidence };
      }
      return { passed: false, stars: 0, confidence };
    }

    case 'syllable': {
      // Target is e.g. "ra" — check if transcript contains it
      if (tr.includes(t) || levenshtein(tr, t) <= 1) {
        const stars = confidence > 0.75 ? 3 : confidence > 0.5 ? 2 : 1;
        return { passed: true, stars, confidence };
      }
      return { passed: false, stars: 0, confidence };
    }

    case 'word': {
      // Levenshtein distance for words
      const dist = levenshtein(tr, t);
      if (dist <= 1 || tr.includes(t)) {
        const stars = dist === 0 && confidence > 0.7 ? 3 : dist <= 1 ? 2 : 1;
        return { passed: true, stars, confidence };
      }
      return { passed: false, stars: 0, confidence };
    }

    case 'phrase': {
      // Word overlap percentage
      const targetWords = t.split(/\s+/);
      const transWords = tr.split(/\s+/);
      let matches = 0;
      for (const tw of targetWords) {
        if (transWords.some((w) => levenshtein(w, tw) <= 1)) {
          matches++;
        }
      }
      const overlap = matches / targetWords.length;
      if (overlap >= 0.6) {
        const stars = overlap >= 0.9 ? 3 : overlap >= 0.75 ? 2 : 1;
        return { passed: true, stars, confidence: overlap };
      }
      return { passed: false, stars: 0, confidence: overlap };
    }

    default:
      return { passed: true, stars: 1, confidence: 1 };
  }
}
