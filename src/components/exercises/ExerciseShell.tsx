import { useState, useCallback, useEffect, type ReactNode } from 'react';
import type { Exercise, LevelId, FoxMood, CompletionMethod } from '../../types';
import { useProgress } from '../../context/ProgressContext';
import { Fox } from '../mascot/Fox';
import { SpeechBubble } from '../mascot/SpeechBubble';
import { StarBurst } from '../feedback/StarBurst';
import { Confetti } from '../feedback/Confetti';
import { ParentOverrideButton } from '../ui/ParentOverrideButton';
import { BigButton } from '../ui/BigButton';
import { playSuccessSound, playStarSound } from '../../utils/audio';
import { speak } from '../../utils/speak';
import { randomFrom, successPhrases, parentApprovePhrases } from '../../data/encouragements';

interface ExerciseShellProps {
  exercise: Exercise;
  levelId: LevelId;
  accentColor: string;
  children: (props: {
    onSuccess: (stars: number, method: CompletionMethod) => void;
    onAttempt: () => void;
    foxMood: FoxMood;
    setFoxMood: (m: FoxMood) => void;
    completed: boolean;
  }) => ReactNode;
  onNext: () => void;
  onBack: () => void;
  showMicNote?: boolean;
}

export function ExerciseShell({
  exercise,
  levelId,
  accentColor,
  children,
  onNext,
  onBack,
  showMicNote = true,
}: ExerciseShellProps) {
  const { state, dispatch, checkTrophies } = useProgress();
  const [foxMood, setFoxMood] = useState<FoxMood>('idle');
  const [bubbleText, setBubbleText] = useState(exercise.instruction);
  const [completed, setCompleted] = useState(false);
  const [stars, setStars] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [newTrophy, setNewTrophy] = useState<{ name: string; emoji: string } | null>(null);

  const existingProgress = state.levels[levelId]?.exercises[exercise.id];
  const wasCompleted = existingProgress?.completed ?? false;

  // Read instruction aloud when exercise starts
  useEffect(() => {
    const timer = setTimeout(() => speak(exercise.instruction, 0.9), 600);
    return () => clearTimeout(timer);
  }, [exercise.instruction]);

  const handleFoxTap = useCallback(() => {
    speak(exercise.instruction, 0.9);
    setBubbleText(exercise.instruction);
  }, [exercise.instruction]);

  const handleSuccess = useCallback((earnedStars: number, method: CompletionMethod) => {
    if (completed) return;

    dispatch({
      type: 'COMPLETE_EXERCISE',
      levelId,
      exerciseId: exercise.id,
      method,
      stars: earnedStars,
    });

    setStars(earnedStars);
    setCompleted(true);
    setFoxMood('celebrating');
    setShowConfetti(earnedStars >= 2);

    const phrase = method === 'parent-approved'
      ? randomFrom(parentApprovePhrases)
      : randomFrom(successPhrases);
    setBubbleText(phrase);

    if (earnedStars >= 2) {
      playStarSound();
    } else {
      playSuccessSound();
    }

    // Check for trophies after a short delay
    setTimeout(() => {
      const trophy = checkTrophies();
      if (trophy) {
        setNewTrophy({ name: trophy.name, emoji: trophy.emoji });
      }
    }, 500);
  }, [completed, dispatch, levelId, exercise.id, checkTrophies]);

  const handleAttempt = useCallback(() => {
    setFoxMood('listening');
    setBubbleText('Jag lyssnar...');
  }, []);

  const handleParentApprove = useCallback(() => {
    handleSuccess(1, 'parent-approved');
  }, [handleSuccess]);

  return (
    <div style={{
      minHeight: '100dvh',
      display: 'flex',
      flexDirection: 'column',
      padding: '16px',
      position: 'relative',
    }}>
      <Confetti active={showConfetti} />

      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '12px',
      }}>
        <button
          onClick={onBack}
          style={{
            background: 'rgba(255,255,255,0.5)',
            border: 'none',
            borderRadius: '50%',
            width: '48px',
            height: '48px',
            fontSize: '24px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          ←
        </button>
        <h2 style={{
          margin: 0,
          fontSize: '22px',
          color: '#2D3436',
          textAlign: 'center',
          flex: 1,
        }}>
          {exercise.name}
        </h2>
        <div style={{ width: 48 }} />
      </div>

      {/* Fox mascot with speech bubble — tap to hear instruction */}
      <button
        onClick={handleFoxTap}
        aria-label="Lyssna på instruktionen"
        style={{
          position: 'fixed',
          bottom: '12px',
          right: '12px',
          zIndex: 50,
          background: 'none',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
          WebkitTapHighlightColor: 'transparent',
        }}
      >
        <SpeechBubble text={bubbleText} visible={!!bubbleText} />
        <Fox mood={foxMood} size={70} />
      </button>

      {/* Exercise content area */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '20px',
        paddingBottom: '120px',
      }}>
        {/* Trophy celebration overlay */}
        {newTrophy && (
          <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100,
            animation: 'fade-in 0.3s ease',
          }} onClick={() => setNewTrophy(null)}>
            <div style={{
              fontSize: '80px',
              animation: 'star-pop 0.5s ease-out',
            }}>
              {newTrophy.emoji}
            </div>
            <div style={{
              color: 'white',
              fontSize: '28px',
              fontWeight: 700,
              marginTop: '16px',
            }}>
              {newTrophy.name}
            </div>
            <div style={{
              color: 'rgba(255,255,255,0.8)',
              fontSize: '18px',
              marginTop: '8px',
            }}>
              Tryck för att fortsätta
            </div>
          </div>
        )}

        {/* Instruction */}
        <p style={{
          fontSize: '24px',
          color: '#2D3436',
          textAlign: 'center',
          margin: '0 0 8px 0',
          fontWeight: 600,
        }}>
          {exercise.instruction}
        </p>

        {/* Exercise-specific content */}
        {children({
          onSuccess: handleSuccess,
          onAttempt: handleAttempt,
          foxMood,
          setFoxMood,
          completed,
        })}

        {/* Stars result */}
        <StarBurst stars={stars} visible={completed} />

        {/* Parent override (always visible for speech exercises) */}
        {!completed && showMicNote && (
          <div style={{ marginTop: '16px' }}>
            <ParentOverrideButton onApprove={handleParentApprove} />
          </div>
        )}

        {/* After completion */}
        {(completed || wasCompleted) && (
          <BigButton onClick={onNext} color={accentColor} size="large">
            Nästa! →
          </BigButton>
        )}
      </div>
    </div>
  );
}
