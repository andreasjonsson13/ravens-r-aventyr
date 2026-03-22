import { useProgress } from '../context/ProgressContext';
import type { NavigationState } from '../types';

interface TrophyRoomProps {
  onNavigate: (nav: NavigationState) => void;
}

const ALL_TROPHIES = [
  { id: 'first-exercise', name: 'Första övningen!', emoji: '🌟' },
  { id: 'listener', name: 'Lyssnarmästare', emoji: '👂' },
  { id: 'tongue-pro', name: 'Tungexpert', emoji: '👅' },
  { id: 'r-master', name: 'R-mästare', emoji: '🦊' },
  { id: 'syllable-star', name: 'Stavelsestjärna', emoji: '🎵' },
  { id: 'word-wizard', name: 'Ordtrollkarl', emoji: '📖' },
  { id: 'phrase-champion', name: 'Meningschampion', emoji: '🏆' },
  { id: 'star-25', name: 'Stjärnsamlare', emoji: '⭐' },
  { id: 'star-50', name: 'Superstjärna', emoji: '🌠' },
  { id: 'streak-3', name: 'Tre dagar i rad!', emoji: '🔥' },
];

export function TrophyRoom({ onNavigate }: TrophyRoomProps) {
  const { state } = useProgress();

  return (
    <div style={{
      minHeight: '100dvh',
      background: 'linear-gradient(180deg, #FFF8E1 0%, #FFE082 100%)',
      padding: '20px',
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        marginBottom: '24px',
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
        <h2 style={{ margin: '0 0 0 12px', fontSize: '24px', color: '#2D3436' }}>
          🏆 Troféskåpet
        </h2>
      </div>

      {/* Stats */}
      <div style={{
        display: 'flex',
        gap: '16px',
        justifyContent: 'center',
        marginBottom: '24px',
      }}>
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '16px 24px',
          textAlign: 'center',
          boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
        }}>
          <div style={{ fontSize: '32px' }}>⭐</div>
          <div style={{ fontSize: '24px', fontWeight: 700, color: '#F1C40F' }}>{state.stars}</div>
          <div style={{ fontSize: '13px', color: '#999' }}>stjärnor</div>
        </div>
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '16px 24px',
          textAlign: 'center',
          boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
        }}>
          <div style={{ fontSize: '32px' }}>🏆</div>
          <div style={{ fontSize: '24px', fontWeight: 700, color: '#FF9800' }}>{state.trophies.length}</div>
          <div style={{ fontSize: '13px', color: '#999' }}>troféer</div>
        </div>
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '16px 24px',
          textAlign: 'center',
          boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
        }}>
          <div style={{ fontSize: '32px' }}>🔥</div>
          <div style={{ fontSize: '24px', fontWeight: 700, color: '#F44336' }}>{state.consecutiveDays}</div>
          <div style={{ fontSize: '13px', color: '#999' }}>dagar i rad</div>
        </div>
      </div>

      {/* Trophy grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
        gap: '16px',
        maxWidth: '600px',
        margin: '0 auto',
      }}>
        {ALL_TROPHIES.map((trophy) => {
          const earned = state.trophies.some((t) => t.id === trophy.id);
          return (
            <div
              key={trophy.id}
              style={{
                background: earned ? 'white' : '#f5f5f5',
                borderRadius: '16px',
                padding: '20px',
                textAlign: 'center',
                opacity: earned ? 1 : 0.4,
                boxShadow: earned ? '0 2px 10px rgba(0,0,0,0.1)' : 'none',
                transition: 'transform 0.2s ease',
              }}
            >
              <div style={{
                fontSize: '40px',
                marginBottom: '8px',
                filter: earned ? 'none' : 'grayscale(1)',
              }}>
                {trophy.emoji}
              </div>
              <div style={{
                fontSize: '14px',
                fontWeight: 600,
                color: earned ? '#2D3436' : '#ccc',
              }}>
                {earned ? trophy.name : '???'}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
