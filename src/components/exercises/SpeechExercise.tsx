import { useState, useCallback, useEffect } from 'react';
import type { Exercise, LevelId, ExerciseType } from '../../types';
import { ExerciseShell } from './ExerciseShell';
import { MicButton } from '../ui/MicButton';
import { useSpeechRecognition } from '../../hooks/useSpeechRecognition';
import { scoreAttempt } from '../../utils/scoring';
import { playEncourageSound } from '../../utils/audio';
import { randomFrom, nearMissPhrases, encouragePhrases } from '../../data/encouragements';
import { speak } from '../../utils/speak';
import { WORD_EMOJI } from '../../data/words';

interface Props {
  exercise: Exercise;
  levelId: LevelId;
  accentColor: string;
  exerciseType: ExerciseType;
  onNext: () => void;
  onBack: () => void;
}

export function SpeechExercise({ exercise, levelId, accentColor, exerciseType, onNext, onBack }: Props) {
  return (
    <ExerciseShell
      exercise={exercise}
      levelId={levelId}
      accentColor={accentColor}
      onNext={onNext}
      onBack={onBack}
      showMicNote={true}
    >
      {({ onSuccess, onAttempt, setFoxMood, completed }) => (
        <SpeechContent
          exercise={exercise}
          exerciseType={exerciseType}
          accentColor={accentColor}
          onSuccess={onSuccess}
          onAttempt={onAttempt}
          setFoxMood={setFoxMood}
          completed={completed}
        />
      )}
    </ExerciseShell>
  );
}

function SpeechContent({
  exercise,
  exerciseType,
  accentColor,
  onSuccess,
  onAttempt,
  setFoxMood,
  completed,
}: {
  exercise: Exercise;
  exerciseType: ExerciseType;
  accentColor: string;
  onSuccess: (stars: number, method: 'speech') => void;
  onAttempt: () => void;
  setFoxMood: (m: 'idle' | 'listening' | 'happy' | 'encouraging' | 'celebrating') => void;
  completed: boolean;
}) {
  // For word exercises with multiple targets
  const targets = exercise.targets ?? (exercise.target ? [exercise.target] : []);
  const [currentTargetIndex, setCurrentTargetIndex] = useState(0);
  const [wordStars, setWordStars] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);

  const currentTarget = targets[currentTargetIndex] ?? exercise.target ?? '';

  // Speak the target word/phrase when it changes (not for isolation exercises)
  useEffect(() => {
    if (currentTarget && exerciseType !== 'isolation') {
      const timer = setTimeout(() => speak(currentTarget, 0.8), 400);
      return () => clearTimeout(timer);
    }
  }, [currentTarget, exerciseType]);

  const handleResult = useCallback((transcript: string, confidence: number) => {
    const result = scoreAttempt(currentTarget, transcript, exerciseType, confidence);

    if (result.passed) {
      if (targets.length > 1) {
        // Multi-word exercise
        const newWordStars = [...wordStars, result.stars];
        setWordStars(newWordStars);

        if (currentTargetIndex < targets.length - 1) {
          setCurrentTargetIndex((i) => i + 1);
          setFoxMood('happy');
          setFeedback('Bra! Nästa ord!');
          setTimeout(() => {
            setFeedback(null);
            setFoxMood('idle');
          }, 1000);
        } else {
          // All words done
          const avgStars = Math.round(newWordStars.reduce((a, b) => a + b, 0) / newWordStars.length);
          onSuccess(Math.max(1, avgStars), 'speech');
        }
      } else {
        onSuccess(result.stars, 'speech');
      }
    } else {
      setFoxMood('encouraging');
      setFeedback(randomFrom(confidence > 0.3 ? nearMissPhrases : encouragePhrases));
      playEncourageSound();
      setTimeout(() => {
        setFeedback(null);
        setFoxMood('idle');
      }, 2000);
    }
  }, [currentTarget, exerciseType, targets, wordStars, currentTargetIndex, onSuccess, setFoxMood]);

  const { isListening, isSupported, start, stop, error } = useSpeechRecognition(handleResult);

  const handleMicClick = () => {
    if (isListening) {
      stop();
    } else {
      onAttempt();
      start();
    }
  };

  // Highlight R letters in the target
  const highlightR = (text: string) => {
    return text.split('').map((char, i) => (
      <span key={i} style={{
        color: char.toLowerCase() === 'r' ? accentColor : 'inherit',
        fontWeight: char.toLowerCase() === 'r' ? 800 : 700,
        fontSize: char.toLowerCase() === 'r' ? '1.15em' : '1em',
      }}>
        {char}
      </span>
    ));
  };

  return (
    <div style={{ textAlign: 'center' }}>
      {/* Target display - per-word emoji for word exercises, exercise emoji for others */}
      {(exerciseType === 'word' ? WORD_EMOJI[currentTarget] : exercise.imageEmoji) && (
        <div style={{ fontSize: '64px', marginBottom: '8px' }}>
          {exerciseType === 'word' ? (WORD_EMOJI[currentTarget] ?? '❓') : exercise.imageEmoji}
        </div>
      )}

      <div style={{
        fontSize: exerciseType === 'phrase' ? '32px' : '48px',
        fontWeight: 700,
        color: '#2D3436',
        marginBottom: '8px',
        textTransform: exerciseType === 'phrase' ? 'none' : 'uppercase',
        letterSpacing: exerciseType === 'isolation' ? '8px' : '2px',
      }}>
        {highlightR(currentTarget)}
      </div>

      {/* Listen button */}
      {exerciseType !== 'isolation' && (
        <button
          onClick={() => speak(currentTarget, 0.8)}
          style={{
            background: '#4ECDC4',
            border: 'none',
            borderRadius: '50%',
            width: '56px',
            height: '56px',
            fontSize: '26px',
            cursor: 'pointer',
            marginBottom: '20px',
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
      )}

      {/* Multi-word progress */}
      {targets.length > 1 && (
        <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginBottom: '16px' }}>
          {targets.map((_, i) => (
            <div key={i} style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              background: i < currentTargetIndex ? '#4CAF50' : i === currentTargetIndex ? accentColor : '#ddd',
            }} />
          ))}
        </div>
      )}

      {/* Feedback */}
      {feedback && (
        <p style={{
          fontSize: '20px',
          color: '#666',
          margin: '0 0 16px',
          animation: 'fade-in 0.3s ease',
        }}>
          {feedback}
        </p>
      )}

      {/* Error */}
      {error && (
        <p style={{ fontSize: '16px', color: '#F44336', margin: '0 0 16px' }}>
          {error}
        </p>
      )}

      {/* Mic button */}
      {!completed && (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <MicButton
            isListening={isListening}
            onClick={handleMicClick}
            disabled={!isSupported}
          />
        </div>
      )}

      {!isSupported && !completed && (
        <p style={{ fontSize: '14px', color: '#999', marginTop: '12px' }}>
          Taligenkänning stöds inte — använd Godkänn-knappen
        </p>
      )}
    </div>
  );
}
