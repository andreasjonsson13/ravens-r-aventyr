interface StarBurstProps {
  stars: number;
  visible: boolean;
}

export function StarBurst({ stars, visible }: StarBurstProps) {
  if (!visible || stars === 0) return null;

  return (
    <div style={{
      display: 'flex',
      gap: '8px',
      justifyContent: 'center',
      padding: '16px',
    }}>
      {Array.from({ length: 3 }, (_, i) => (
        <span
          key={i}
          style={{
            fontSize: '48px',
            animation: i < stars ? `star-pop 0.4s ease-out ${i * 0.15}s both` : 'none',
            opacity: i < stars ? 1 : 0.2,
            filter: i < stars ? 'none' : 'grayscale(1)',
          }}
        >
          ⭐
        </span>
      ))}
    </div>
  );
}
