import { useState, useEffect } from 'react';
import type { Exercise, LevelId } from '../../types';
import { ExerciseShell } from './ExerciseShell';
import { playSuccessSound, playEncourageSound } from '../../utils/audio';
import { speak } from '../../utils/speak';
import { WORD_EMOJI } from '../../data/words';

function hasR(word: string): boolean {
  return word.toLowerCase().includes('r');
}

interface Props {
  exercise: Exercise;
  levelId: LevelId;
  accentColor: string;
  onNext: () => void;
  onBack: () => void;
}

export function PickImageExercise({ exercise, levelId, accentColor, onNext, onBack }: Props) {
  return (
    <ExerciseShell
      exercise={exercise}
      levelId={levelId}
      accentColor={accentColor}
      onNext={onNext}
      onBack={onBack}
      showMicNote={false}
    >
      {({ onSuccess, completed }) => (
        <PickContent
          exercise={exercise}
          onSuccess={onSuccess}
          completed={completed}
        />
      )}
    </ExerciseShell>
  );
}

function PickContent({
  exercise,
  onSuccess,
  completed,
}: {
  exercise: Exercise;
  onSuccess: (stars: number, method: 'parent-approved') => void;
  completed: boolean;
}) {
  // Each target is a comma-separated string like "ros,sol,bil" where the first has R
  const rounds = (exercise.targets ?? []).map((t) => t.split(',').map((w) => w.trim()));
  const [currentRound, setCurrentRound] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [showResult, setShowResult] = useState<string | null>(null); // word that was tapped
  const [shuffled, setShuffled] = useState<string[]>([]);

  const words = rounds[currentRound] ?? [];
  const isLastRound = currentRound >= rounds.length - 1;

  // Shuffle words for each round
  useEffect(() => {
    setShuffled([...words].sort(() => Math.random() - 0.5));
  }, [currentRound]); // eslint-disable-line react-hooks/exhaustive-deps

  // Don't auto-speak — let the child figure it out from the images

  const handlePick = (word: string) => {
    if (completed || showResult) return;

    setShowResult(word);
    const isCorrect = hasR(word);

    if (isCorrect) {
      setCorrect((c) => c + 1);
      playSuccessSound();
    } else {
      playEncourageSound();
    }

    setTimeout(() => {
      setShowResult(null);
      if (isLastRound) {
        const total = rounds.length;
        const finalCorrect = correct + (isCorrect ? 1 : 0);
        const pct = finalCorrect / total;
        const stars = pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : pct >= 0.5 ? 1 : 0;
        if (stars > 0) {
          onSuccess(stars, 'parent-approved');
        }
      } else {
        setCurrentRound((r) => r + 1);
      }
    }, 1000);
  };

  if (shuffled.length === 0) return null;

  return (
    <div style={{ textAlign: 'center' }}>
      {/* Progress dots */}
      <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginBottom: '24px' }}>
        {rounds.map((_, i) => (
          <div key={i} style={{
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            background: i < currentRound ? '#4CAF50' : i === currentRound ? '#FF9800' : '#ddd',
          }} />
        ))}
      </div>

      {/* Listen to all words button */}
      <button
        onClick={() => {
          // Read all words with a pause between them
          shuffled.forEach((w, i) => {
            setTimeout(() => speak(w), i * 1200);
          });
        }}
        style={{
          background: '#4ECDC4',
          border: 'none',
          borderRadius: '50%',
          width: '56px',
          height: '56px',
          fontSize: '26px',
          cursor: 'pointer',
          marginBottom: '24px',
          boxShadow: '0 3px 12px rgba(78,205,196,0.4)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          WebkitTapHighlightColor: 'transparent',
        }}
        aria-label="Lyssna igen"
      >
        🔊
      </button>

      {/* Image grid */}
      <div style={{
        display: 'flex',
        gap: '16px',
        justifyContent: 'center',
        flexWrap: 'wrap',
      }}>
        {shuffled.map((word) => {
          const isSelected = showResult === word;
          const isCorrectPick = isSelected && hasR(word);
          const isWrongPick = isSelected && !hasR(word);

          return (
            <button
              key={word}
              onClick={() => handlePick(word)}
              disabled={!!showResult || completed}
              style={{
                width: '140px',
                height: '140px',
                borderRadius: '20px',
                border: isCorrectPick
                  ? '4px solid #4CAF50'
                  : isWrongPick
                  ? '4px solid #F44336'
                  : '4px solid #eee',
                background: isCorrectPick
                  ? '#E8F5E9'
                  : isWrongPick
                  ? '#FFEBEE'
                  : 'white',
                cursor: showResult || completed ? 'default' : 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                fontSize: '50px',
                transition: 'transform 0.15s ease, border-color 0.2s ease',
                boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
                WebkitTapHighlightColor: 'transparent',
                fontFamily: 'inherit',
              }}
              onPointerDown={(e) => {
                if (!showResult && !completed) (e.currentTarget as HTMLElement).style.transform = 'scale(0.93)';
              }}
              onPointerUp={(e) => {
                (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
              }}
              onPointerLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
              }}
            >
              <span>{WORD_EMOJI[word] ?? '❓'}</span>
              {isSelected && (
                <span style={{
                  fontSize: '28px',
                  animation: 'star-pop 0.3s ease-out',
                }}>
                  {isCorrectPick ? '✅' : '❌'}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
