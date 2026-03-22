interface MicButtonProps {
  isListening: boolean;
  onClick: () => void;
  disabled?: boolean;
}

export function MicButton({ isListening, onClick, disabled = false }: MicButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={isListening ? 'Stoppa inspelning' : 'Starta inspelning'}
      style={{
        width: '100px',
        height: '100px',
        borderRadius: '50%',
        border: 'none',
        background: isListening ? '#F44336' : '#4ECDC4',
        color: 'white',
        fontSize: '40px',
        cursor: disabled ? 'default' : 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        transition: 'background 0.3s ease, transform 0.15s ease',
        boxShadow: isListening
          ? '0 0 0 8px rgba(244, 67, 54, 0.3)'
          : '0 4px 20px rgba(78, 205, 196, 0.4)',
        animation: isListening ? 'mic-pulse 1.5s ease-in-out infinite' : 'none',
        WebkitTapHighlightColor: 'transparent',
        opacity: disabled ? 0.5 : 1,
      }}
      onPointerDown={(e) => {
        if (!disabled) (e.currentTarget as HTMLElement).style.transform = 'scale(0.9)';
      }}
      onPointerUp={(e) => {
        (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
      }}
      onPointerLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
      }}
    >
      {isListening ? '⏹️' : '🎤'}
    </button>
  );
}
