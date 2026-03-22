import { useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import type { NavigationState } from '../types';
import { BigButton } from '../components/ui/BigButton';

interface ParentSettingsProps {
  onNavigate: (nav: NavigationState) => void;
}

export function ParentSettings({ onNavigate }: ParentSettingsProps) {
  const { state, dispatch } = useProgress();
  const [confirmReset, setConfirmReset] = useState(false);
  const [gateOpen, setGateOpen] = useState(false);
  const [holdStart, setHoldStart] = useState<number | null>(null);

  // Parent gate: hold button for 3 seconds
  const handleGateDown = () => {
    setHoldStart(Date.now());
  };

  const handleGateUp = () => {
    if (holdStart && Date.now() - holdStart >= 2000) {
      setGateOpen(true);
    }
    setHoldStart(null);
  };

  if (!gateOpen) {
    return (
      <div style={{
        minHeight: '100dvh',
        background: '#f5f5f5',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        gap: '20px',
      }}>
        <button
          onClick={() => onNavigate({ view: 'home' })}
          style={{
            position: 'absolute',
            top: '20px',
            left: '20px',
            background: 'rgba(255,255,255,0.6)',
            border: 'none',
            borderRadius: '50%',
            width: '48px',
            height: '48px',
            fontSize: '24px',
            cursor: 'pointer',
          }}
        >
          ←
        </button>
        <p style={{ fontSize: '18px', color: '#666', textAlign: 'center' }}>
          Håll knappen i 3 sekunder för att öppna
        </p>
        <button
          onPointerDown={handleGateDown}
          onPointerUp={handleGateUp}
          onPointerLeave={() => setHoldStart(null)}
          style={{
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            background: holdStart ? '#4CAF50' : '#ddd',
            border: 'none',
            fontSize: '40px',
            cursor: 'pointer',
            transition: 'background 0.3s ease',
          }}
        >
          🔒
        </button>
      </div>
    );
  }

  const totalExercises = Object.values(state.levels).reduce((sum, l) => sum + l.totalCount, 0);
  const completedExercises = Object.values(state.levels).reduce((sum, l) => sum + l.completedCount, 0);

  return (
    <div style={{
      minHeight: '100dvh',
      background: '#f5f5f5',
      padding: '20px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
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
          }}
        >
          ←
        </button>
        <h2 style={{ margin: '0 0 0 12px', fontSize: '22px', color: '#2D3436' }}>
          Föräldrapanel
        </h2>
      </div>

      <div style={{
        maxWidth: '500px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      }}>
        {/* Stats card */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '20px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
        }}>
          <h3 style={{ margin: '0 0 12px', fontSize: '18px', color: '#2D3436' }}>Statistik</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <div style={{ fontSize: '14px', color: '#999' }}>Övningar klara</div>
              <div style={{ fontSize: '20px', fontWeight: 700 }}>{completedExercises} / {totalExercises}</div>
            </div>
            <div>
              <div style={{ fontSize: '14px', color: '#999' }}>Stjärnor</div>
              <div style={{ fontSize: '20px', fontWeight: 700 }}>⭐ {state.stars}</div>
            </div>
            <div>
              <div style={{ fontSize: '14px', color: '#999' }}>Troféer</div>
              <div style={{ fontSize: '20px', fontWeight: 700 }}>🏆 {state.trophies.length}</div>
            </div>
            <div>
              <div style={{ fontSize: '14px', color: '#999' }}>Dagar i rad</div>
              <div style={{ fontSize: '20px', fontWeight: 700 }}>🔥 {state.consecutiveDays}</div>
            </div>
          </div>
        </div>

        {/* Unlock all */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '20px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
        }}>
          <h3 style={{ margin: '0 0 12px', fontSize: '18px', color: '#2D3436' }}>Testläge</h3>
          <p style={{ fontSize: '14px', color: '#666', marginBottom: '12px' }}>
            Lås upp alla nivåer för att testa utan att behöva klara dem i ordning.
          </p>
          <BigButton
            onClick={() => dispatch({ type: 'UNLOCK_ALL' })}
            color="#FF9800"
          >
            🔓 Lås upp alla nivåer
          </BigButton>
        </div>

        {/* Info card */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '20px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
        }}>
          <h3 style={{ margin: '0 0 12px', fontSize: '18px', color: '#2D3436' }}>Om appen</h3>
          <p style={{ fontSize: '14px', color: '#666', lineHeight: 1.5, margin: 0 }}>
            Rävens R-äventyr följer en logopedisk progression för att lära barn det svenska R-ljudet.
            Nivåerna går från att lyssna och identifiera R, via munmotoriska övningar,
            till att säga isolerade R-ljud, stavelser, ord och till slut hela meningar.
          </p>
          <p style={{ fontSize: '14px', color: '#666', lineHeight: 1.5, margin: '12px 0 0' }}>
            Taligenkänning fungerar bäst i Chrome. Om den inte fungerar perfekt,
            använd "Godkänn"-knappen för att markera övningen som klar.
          </p>
        </div>

        {/* Reset */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '20px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
        }}>
          <h3 style={{ margin: '0 0 12px', fontSize: '18px', color: '#2D3436' }}>Återställ</h3>
          {!confirmReset ? (
            <BigButton onClick={() => setConfirmReset(true)} color="#F44336">
              Nollställ alla framsteg
            </BigButton>
          ) : (
            <div style={{ display: 'flex', gap: '12px' }}>
              <BigButton
                onClick={() => {
                  dispatch({ type: 'RESET_ALL' });
                  setConfirmReset(false);
                }}
                color="#F44336"
              >
                Ja, nollställ
              </BigButton>
              <BigButton onClick={() => setConfirmReset(false)} color="#999">
                Avbryt
              </BigButton>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
