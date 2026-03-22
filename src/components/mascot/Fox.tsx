import type { FoxMood } from '../../types';
import './Fox.css';

interface FoxProps {
  mood: FoxMood;
  size?: number;
}

export function Fox({ mood, size = 120 }: FoxProps) {
  return (
    <div className={`fox fox--${mood}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        {/* Tail */}
        <g className="fox__tail">
          <path
            d="M20 85 Q5 70 15 55 Q25 45 35 60 Q30 75 25 80Z"
            fill="#E67E22"
          />
          <path
            d="M15 55 Q20 48 25 53"
            fill="#FFF8E7"
            stroke="none"
          />
        </g>

        {/* Body */}
        <ellipse cx="60" cy="85" rx="28" ry="22" fill="#E67E22" />
        <ellipse cx="60" cy="88" rx="18" ry="14" fill="#FFF8E7" />

        {/* Head */}
        <g className="fox__head">
          {/* Face shape */}
          <circle cx="60" cy="50" r="25" fill="#E67E22" />

          {/* Left ear */}
          <g className="fox__ear fox__ear--left">
            <polygon points="40,30 32,8 50,25" fill="#E67E22" />
            <polygon points="41,27 36,14 48,25" fill="#FFB74D" />
          </g>

          {/* Right ear */}
          <g className="fox__ear fox__ear--right">
            <polygon points="80,30 88,8 70,25" fill="#E67E22" />
            <polygon points="79,27 84,14 72,25" fill="#FFB74D" />
          </g>

          {/* White face patch */}
          <ellipse cx="60" cy="58" rx="16" ry="14" fill="#FFF8E7" />

          {/* Eyes */}
          <g className="fox__eyes">
            <circle cx="50" cy="46" r="4" fill="#2D3436" />
            <circle cx="70" cy="46" r="4" fill="#2D3436" />
            {/* Eye shine */}
            <circle cx="51.5" cy="44.5" r="1.5" fill="white" />
            <circle cx="71.5" cy="44.5" r="1.5" fill="white" />
          </g>

          {/* Nose */}
          <ellipse cx="60" cy="55" rx="3" ry="2.5" fill="#2D3436" />

          {/* Mouth - changes with mood */}
          <g className="fox__mouth">
            {mood === 'happy' || mood === 'celebrating' ? (
              <path d="M54 59 Q60 66 66 59" stroke="#2D3436" strokeWidth="1.5" fill="none" />
            ) : mood === 'encouraging' ? (
              <path d="M55 60 Q60 63 65 60" stroke="#2D3436" strokeWidth="1.5" fill="none" />
            ) : (
              <path d="M56 60 Q60 62 64 60" stroke="#2D3436" strokeWidth="1.5" fill="none" />
            )}
          </g>

          {/* Cheek blush when happy */}
          {(mood === 'happy' || mood === 'celebrating') && (
            <>
              <circle cx="42" cy="54" r="4" fill="#FFCCBC" opacity="0.6" />
              <circle cx="78" cy="54" r="4" fill="#FFCCBC" opacity="0.6" />
            </>
          )}
        </g>

        {/* Stars around fox when celebrating */}
        {mood === 'celebrating' && (
          <g className="fox__stars">
            <text x="15" y="25" fontSize="14" className="fox__star-1">⭐</text>
            <text x="90" y="20" fontSize="12" className="fox__star-2">✨</text>
            <text x="95" y="55" fontSize="14" className="fox__star-3">⭐</text>
            <text x="10" y="60" fontSize="12" className="fox__star-4">✨</text>
          </g>
        )}
      </svg>
    </div>
  );
}
