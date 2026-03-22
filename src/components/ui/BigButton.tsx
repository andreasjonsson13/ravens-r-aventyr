import type { ReactNode } from 'react';

interface BigButtonProps {
  onClick: () => void;
  children: ReactNode;
  color?: string;
  disabled?: boolean;
  size?: 'normal' | 'large';
}

export function BigButton({ onClick, children, color = '#4ECDC4', disabled = false, size = 'normal' }: BigButtonProps) {
  const px = size === 'large' ? '40px 60px' : '20px 40px';
  const fontSize = size === 'large' ? '28px' : '22px';

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        background: disabled ? '#ccc' : color,
        color: 'white',
        border: 'none',
        borderRadius: '20px',
        padding: px,
        fontSize,
        fontWeight: 700,
        fontFamily: 'inherit',
        cursor: disabled ? 'default' : 'pointer',
        transition: 'transform 0.15s ease, box-shadow 0.15s ease',
        boxShadow: disabled ? 'none' : `0 4px 15px ${color}44`,
        minWidth: '80px',
        minHeight: '64px',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
        WebkitTapHighlightColor: 'transparent',
        userSelect: 'none',
      }}
      onPointerDown={(e) => {
        if (!disabled) (e.currentTarget as HTMLElement).style.transform = 'scale(0.95)';
      }}
      onPointerUp={(e) => {
        (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
      }}
      onPointerLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
      }}
    >
      {children}
    </button>
  );
}
