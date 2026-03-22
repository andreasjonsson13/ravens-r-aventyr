import { useProgress } from '../context/ProgressContext';
import { getLevelById } from '../data/levels';
import type { LevelId, NavigationState } from '../types';
import { ProgressBar } from '../components/feedback/ProgressBar';
import { StarCounter } from '../components/rewards/StarCounter';

interface LevelMapProps {
  levelId: LevelId;
  onNavigate: (nav: NavigationState) => void;
}

export function LevelMap({ levelId, onNavigate }: LevelMapProps) {
  const { state } = useProgress();
  const level = getLevelById(levelId);

  if (!level) return null;

  const progress = state.levels[levelId];

  return (
    <div style={{
      minHeight: '100dvh',
      background: `linear-gradient(180deg, ${level.theme.bg} 0%, white 100%)`,
      padding: '20px',
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '16px',
      }}>
        <button
          onClick={() => onNavigate({ view: 'home' })}
          style={{
            background: 'rgba(255,255,255,0.6)',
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
        <div style={{ textAlign: 'center', flex: 1 }}>
          <h2 style={{ margin: 0, fontSize: '24px', color: '#2D3436' }}>
            {level.emoji} {level.name}
          </h2>
          <p style={{ margin: '4px 0 0', fontSize: '14px', color: '#666' }}>
            {level.subtitle}
          </p>
        </div>
        <StarCounter count={state.stars} />
      </div>

      {/* Progress */}
      <div style={{ maxWidth: '400px', margin: '0 auto 20px' }}>
        <ProgressBar
          current={progress.completedCount}
          total={progress.totalCount}
          color={level.theme.accent}
        />
      </div>

      {/* Exercise list */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        maxWidth: '500px',
        margin: '0 auto',
      }}>
        {level.exercises.map((exercise, index) => {
          const exProgress = progress.exercises[exercise.id];
          const isCompleted = exProgress?.completed ?? false;
          const starsEarned = exProgress?.starsEarned ?? 0;

          return (
            <button
              key={exercise.id}
              onClick={() => onNavigate({
                view: 'exercise',
                levelId,
                exerciseId: exercise.id,
              })}
              style={{
                width: '100%',
                background: 'white',
                border: isCompleted ? `2px solid ${level.theme.accent}` : '2px solid #eee',
                borderRadius: '16px',
                padding: '16px 20px',
                cursor: 'pointer',
                textAlign: 'left',
                fontFamily: 'inherit',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                transition: 'transform 0.15s ease',
                WebkitTapHighlightColor: 'transparent',
              }}
              onPointerDown={(e) => {
                (e.currentTarget as HTMLElement).style.transform = 'scale(0.97)';
              }}
              onPointerUp={(e) => {
                (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
              }}
              onPointerLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
              }}
            >
              {/* Number */}
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                background: isCompleted ? level.theme.accent : '#f5f5f5',
                color: isCompleted ? 'white' : '#999',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                fontWeight: 700,
                flexShrink: 0,
              }}>
                {isCompleted ? '✓' : index + 1}
              </div>

              {/* Info */}
              <div style={{ flex: 1 }}>
                <div style={{
                  fontSize: '18px',
                  fontWeight: 600,
                  color: '#2D3436',
                }}>
                  {exercise.name}
                </div>
                <div style={{
                  fontSize: '14px',
                  color: '#888',
                  marginTop: '2px',
                }}>
                  {exercise.description}
                </div>
              </div>

              {/* Stars */}
              <div style={{ fontSize: '16px', whiteSpace: 'nowrap' }}>
                {Array.from({ length: 3 }, (_, i) => (
                  <span key={i} style={{ opacity: i < starsEarned ? 1 : 0.2 }}>⭐</span>
                ))}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
