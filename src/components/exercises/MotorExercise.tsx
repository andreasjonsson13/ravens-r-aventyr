import { useState, useEffect, useRef } from 'react';
import type { Exercise, LevelId } from '../../types';
import { ExerciseShell } from './ExerciseShell';
import { BigButton } from '../ui/BigButton';

interface Props {
  exercise: Exercise;
  levelId: LevelId;
  accentColor: string;
  onNext: () => void;
  onBack: () => void;
}

export function MotorExercise({ exercise, levelId, accentColor, onNext, onBack }: Props) {
  return (
    <ExerciseShell
      exercise={exercise}
      levelId={levelId}
      accentColor={accentColor}
      onNext={onNext}
      onBack={onBack}
      showMicNote={false}
    >
      {({ onSuccess, setFoxMood, completed }) => (
        <MotorContent
          exercise={exercise}
          accentColor={accentColor}
          onSuccess={onSuccess}
          setFoxMood={setFoxMood}
          completed={completed}
        />
      )}
    </ExerciseShell>
  );
}

function MotorContent({
  exercise,
  accentColor,
  onSuccess,
  setFoxMood,
  completed,
}: {
  exercise: Exercise;
  accentColor: string;
  onSuccess: (stars: number, method: 'parent-approved') => void;
  setFoxMood: (m: 'idle' | 'listening' | 'happy' | 'encouraging' | 'celebrating') => void;
  completed: boolean;
}) {
  const [started, setStarted] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [done, setDone] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (started && countdown > 0) {
      setFoxMood('encouraging');
      intervalRef.current = window.setInterval(() => {
        setCountdown((c) => {
          if (c <= 1) {
            if (intervalRef.current) clearInterval(intervalRef.current);
            setDone(true);
            setFoxMood('happy');
            return 0;
          }
          return c - 1;
        });
      }, 1000);
      return () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
      };
    }
  }, [started, setFoxMood]);

  const handleStart = () => {
    setStarted(true);
    setCountdown(5);
    setDone(false);
  };

  return (
    <div style={{ textAlign: 'center' }}>
      {/* Big emoji for the exercise */}
      <div style={{
        fontSize: '80px',
        marginBottom: '16px',
        animation: started && !done ? 'fox-breathe 1s ease-in-out infinite' : 'none',
      }}>
        {exercise.imageEmoji ?? '👅'}
      </div>

      {!started && !completed && (
        <BigButton onClick={handleStart} color={accentColor} size="large">
          Starta! 🏁
        </BigButton>
      )}

      {started && !done && (
        <div>
          <div style={{
            fontSize: '72px',
            fontWeight: 700,
            color: accentColor,
            animation: 'star-pop 0.5s ease-out',
          }}>
            {countdown}
          </div>
          <p style={{ fontSize: '20px', color: '#666', margin: '8px 0 0' }}>
            Håll i dig!
          </p>
        </div>
      )}

      {done && !completed && (
        <div>
          <p style={{ fontSize: '24px', fontWeight: 600, color: '#4CAF50', marginBottom: '16px' }}>
            Fantastiskt! Du klarade det!
          </p>
          <BigButton onClick={() => onSuccess(2, 'parent-approved')} color="#4CAF50" size="large">
            ✅ Klart!
          </BigButton>
        </div>
      )}
    </div>
  );
}
