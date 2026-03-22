import { useEffect, useState } from 'react';

interface SpeechBubbleProps {
  text: string;
  visible?: boolean;
}

export function SpeechBubble({ text, visible = true }: SpeechBubbleProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (visible && text) {
      setShow(true);
      const timer = setTimeout(() => setShow(false), 4000);
      return () => clearTimeout(timer);
    } else {
      setShow(false);
    }
  }, [text, visible]);

  if (!show) return null;

  return (
    <div className="speech-bubble" style={{
      position: 'absolute',
      bottom: '100%',
      right: '0',
      background: 'white',
      borderRadius: '16px',
      padding: '8px 14px',
      fontSize: '15px',
      fontWeight: 600,
      color: '#2D3436',
      whiteSpace: 'nowrap',
      maxWidth: '200px',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      animation: 'bubble-appear 0.3s ease-out',
      marginBottom: '6px',
      zIndex: 10,
    }}>
      {text}
      <div style={{
        position: 'absolute',
        bottom: '-8px',
        right: '20px',
        width: 0,
        height: 0,
        borderLeft: '8px solid transparent',
        borderRight: '8px solid transparent',
        borderTop: '8px solid white',
      }} />
    </div>
  );
}
