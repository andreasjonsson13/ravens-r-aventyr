import { useState, useEffect } from 'react';
import type { Exercise, LevelId } from '../../types';
import { ExerciseShell } from './ExerciseShell';
import { BigButton } from '../ui/BigButton';
import { playSuccessSound, playEncourageSound } from '../../utils/audio';
import { speak } from '../../utils/speak';
import { WORD_EMOJI } from '../../data/words';

interface Props {
  exercise: Exercise;
  levelId: LevelId;
  accentColor: string;
  onNext: () => void;
  onBack: () => void;
}

export function ListeningExercise({ exercise, levelId, accentColor, onNext, onBack }: Props) {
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
        <ListeningContent
          exercise={exercise}
          onSuccess={onSuccess}
          completed={completed}
        />
      )}
    </ExerciseShell>
  );
}

function ListeningContent({
  exercise,
  onSuccess,
  completed,
}: {
  exercise: Exercise;
  onSuccess: (stars: number, method: 'parent-approved') => void;
  completed: boolean;
}) {
  const words = exercise.targets ?? [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [showResult, setShowResult] = useState<'correct' | 'wrong' | null>(null);

  const currentWord = words[currentIndex];
  const hasR = currentWord?.toLowerCase().includes('r') ?? false;
  const emoji = WORD_EMOJI[currentWord] ?? '❓';
  const isLastWord = currentIndex >= words.length - 1;

  // Speak word aloud when it changes
  useEffect(() => {
    if (currentWord) {
      const timer = setTimeout(() => speak(currentWord), 300);
      return () => clearTimeout(timer);
    }
  }, [currentWord]);

  const handleAnswer = (answeredHasR: boolean) => {
    if (completed || showResult) return;

    const isCorrect = hasR === answeredHasR;
    setShowResult(isCorrect ? 'correct' : 'wrong');

    if (isCorrect) {
      setCorrect((c) => c + 1);
      playSuccessSound();
    } else {
      playEncourageSound();
    }

    setTimeout(() => {
      setShowResult(null);
      if (isLastWord) {
        const pct = (correct + (isCorrect ? 1 : 0)) / words.length;
        const stars = pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : pct >= 0.5 ? 1 : 0;
        if (stars > 0) {
          onSuccess(stars, 'parent-approved');
        }
      } else {
        setCurrentIndex((i) => i + 1);
      }
    }, 800);
  };

  if (!currentWord) return null;

  return (
    <div style={{ textAlign: 'center' }}>
      {/* Word display */}
      <div style={{
        fontSize: '64px',
        marginBottom: '8px',
      }}>
        {emoji}
      </div>

      {/* Speak button - tap to hear the word */}
      <button
        onClick={() => speak(currentWord)}
        style={{
          background: '#4ECDC4',
          border: 'none',
          borderRadius: '50%',
          width: '64px',
          height: '64px',
          fontSize: '30px',
          cursor: 'pointer',
          marginBottom: '16px',
          boxShadow: '0 3px 12px rgba(78,205,196,0.4)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          WebkitTapHighlightColor: 'transparent',
        }}
        aria-label="Lyssna på ordet"
      >
        🔊
      </button>

      {/* Progress dots */}
      <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginBottom: '24px' }}>
        {words.map((_, i) => (
          <div key={i} style={{
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            background: i < currentIndex ? '#4CAF50' : i === currentIndex ? '#FF9800' : '#ddd',
          }} />
        ))}
      </div>

      {/* Result flash */}
      {showResult && (
        <div style={{
          fontSize: '48px',
          animation: 'star-pop 0.3s ease-out',
          marginBottom: '16px',
        }}>
          {showResult === 'correct' ? '✅' : '❌'}
        </div>
      )}

      {/* Answer buttons */}
      {!completed && !showResult && (
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
          <BigButton onClick={() => handleAnswer(true)} color="#4CAF50" size="large">
            👍 Har R!
          </BigButton>
          <BigButton onClick={() => handleAnswer(false)} color="#F44336" size="large">
            👎 Inget R
          </BigButton>
        </div>
      )}
    </div>
  );
}
