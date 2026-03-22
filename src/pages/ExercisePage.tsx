import type { LevelId, NavigationState } from '../types';
import { getLevelById, getExerciseById } from '../data/levels';
import { ListeningExercise } from '../components/exercises/ListeningExercise';
import { PickImageExercise } from '../components/exercises/PickImageExercise';
import { MotorExercise } from '../components/exercises/MotorExercise';
import { SpeechExercise } from '../components/exercises/SpeechExercise';

interface ExercisePageProps {
  levelId: LevelId;
  exerciseId: string;
  onNavigate: (nav: NavigationState) => void;
}

export function ExercisePage({ levelId, exerciseId, onNavigate }: ExercisePageProps) {
  const level = getLevelById(levelId);
  const exercise = getExerciseById(levelId, exerciseId);

  if (!level || !exercise) {
    onNavigate({ view: 'home' });
    return null;
  }

  const exerciseIndex = level.exercises.findIndex((e) => e.id === exerciseId);
  const nextExercise = level.exercises[exerciseIndex + 1];

  const handleNext = () => {
    if (nextExercise) {
      onNavigate({ view: 'exercise', levelId, exerciseId: nextExercise.id });
    } else {
      onNavigate({ view: 'level-map', levelId });
    }
  };

  const handleBack = () => {
    onNavigate({ view: 'level-map', levelId });
  };

  const bgStyle: React.CSSProperties = {
    background: `linear-gradient(180deg, ${level.theme.bg} 0%, white 100%)`,
    minHeight: '100dvh',
  };

  const sharedProps = {
    exercise,
    levelId,
    accentColor: level.theme.accent,
    onNext: handleNext,
    onBack: handleBack,
  };

  return (
    <div style={bgStyle}>
      {exercise.type === 'listening' && (
        <ListeningExercise {...sharedProps} />
      )}
      {exercise.type === 'listening-pick' && (
        <PickImageExercise {...sharedProps} />
      )}
      {exercise.type === 'motor' && (
        <MotorExercise {...sharedProps} />
      )}
      {(exercise.type === 'isolation' || exercise.type === 'syllable' || exercise.type === 'word' || exercise.type === 'phrase') && (
        <SpeechExercise {...sharedProps} exerciseType={exercise.type} />
      )}
    </div>
  );
}
