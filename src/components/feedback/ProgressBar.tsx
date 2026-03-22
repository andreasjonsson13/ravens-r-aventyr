interface ProgressBarProps {
  current: number;
  total: number;
  color?: string;
}

export function ProgressBar({ current, total, color = '#4ECDC4' }: ProgressBarProps) {
  const pct = total > 0 ? (current / total) * 100 : 0;

  return (
    <div style={{
      width: '100%',
      height: '12px',
      background: 'rgba(255,255,255,0.3)',
      borderRadius: '6px',
      overflow: 'hidden',
    }}>
      <div style={{
        width: `${pct}%`,
        height: '100%',
        background: color,
        borderRadius: '6px',
        transition: 'width 0.5s ease',
      }} />
    </div>
  );
}
