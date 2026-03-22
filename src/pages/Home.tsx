import { useProgress } from '../context/ProgressContext';
import { levels } from '../data/levels';
import type { LevelId, NavigationState } from '../types';
import { Fox } from '../components/mascot/Fox';
import { StarCounter } from '../components/rewards/StarCounter';
import { ProgressBar } from '../components/feedback/ProgressBar';

interface HomeProps {
  onNavigate: (nav: NavigationState) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const { state } = useProgress();

  return (
    <div style={{
      minHeight: '100dvh',
      background: 'linear-gradient(180deg, #FFF8E1 0%, #FFECB3 100%)',
      padding: '20px',
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Fox mood="idle" size={60} />
          <div>
            <h1 style={{ margin: 0, fontSize: '26px', color: '#2D3436' }}>
              Rävens R-äventyr
            </h1>
            <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>
              Lär dig säga R!
            </p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <StarCounter count={state.stars} />
          <button
            onClick={() => onNavigate({ view: 'trophy-room' })}
            style={{
              background: 'rgba(255,255,255,0.8)',
              border: 'none',
              borderRadius: '50%',
              width: '44px',
              height: '44px',
              fontSize: '22px',
              cursor: 'pointer',
            }}
          >
            🏆
          </button>
        </div>
      </div>

      {/* Level path */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        maxWidth: '500px',
        margin: '0 auto',
      }}>
        {levels.map((level, index) => {
          const progress = state.levels[level.id];
          const isUnlocked = progress.unlocked;
          const isComplete = progress.completedCount >= progress.totalCount;
          const isActive = isUnlocked && !isComplete;

          return (
            <div key={level.id}>
              {/* Connector line */}
              {index > 0 && (
                <div style={{
                  width: '4px',
                  height: '20px',
                  background: isUnlocked ? level.theme.accent : '#ddd',
                  margin: '-16px auto 0',
                  borderRadius: '2px',
                }} />
              )}

              <button
                onClick={() => {
                  if (isUnlocked) {
                    onNavigate({ view: 'level-map', levelId: level.id as LevelId });
                  }
                }}
                disabled={!isUnlocked}
                style={{
                  width: '100%',
                  background: isUnlocked ? level.theme.bg : '#f0f0f0',
                  border: isActive ? `3px solid ${level.theme.accent}` : '3px solid transparent',
                  borderRadius: '20px',
                  padding: '20px',
                  cursor: isUnlocked ? 'pointer' : 'default',
                  opacity: isUnlocked ? 1 : 0.5,
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  boxShadow: isActive ? `0 4px 20px ${level.theme.accent}33` : 'none',
                  textAlign: 'left',
                  fontFamily: 'inherit',
                  animation: isActive ? 'fox-breathe 3s ease-in-out infinite' : 'none',
                  WebkitTapHighlightColor: 'transparent',
                }}
                onPointerDown={(e) => {
                  if (isUnlocked) (e.currentTarget as HTMLElement).style.transform = 'scale(0.97)';
                }}
                onPointerUp={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
                }}
                onPointerLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: isUnlocked ? level.theme.accent : '#ccc',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '28px',
                    flexShrink: 0,
                  }}>
                    {isUnlocked ? level.emoji : '🔒'}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontSize: '22px',
                      fontWeight: 700,
                      color: '#2D3436',
                      marginBottom: '4px',
                    }}>
                      {level.name}
                      {isComplete && ' ✅'}
                    </div>
                    <div style={{
                      fontSize: '15px',
                      color: '#666',
                      marginBottom: '8px',
                    }}>
                      {level.subtitle}
                    </div>
                    {isUnlocked && (
                      <ProgressBar
                        current={progress.completedCount}
                        total={progress.totalCount}
                        color={level.theme.accent}
                      />
                    )}
                  </div>
                  {isUnlocked && (
                    <div style={{
                      fontSize: '14px',
                      color: '#999',
                      fontWeight: 600,
                    }}>
                      {progress.completedCount}/{progress.totalCount}
                    </div>
                  )}
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Parent settings button */}
      <div style={{
        textAlign: 'center',
        marginTop: '30px',
      }}>
        <button
          onClick={() => onNavigate({ view: 'parent-settings' })}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '14px',
            color: '#999',
            cursor: 'pointer',
            padding: '10px 20px',
            fontFamily: 'inherit',
          }}
        >
          ⚙️ Föräldrar
        </button>
      </div>
    </div>
  );
}
