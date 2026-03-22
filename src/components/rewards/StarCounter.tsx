export function StarCounter({ count }: { count: number }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      background: 'rgba(255,255,255,0.8)',
      borderRadius: '20px',
      padding: '6px 14px',
      fontSize: '20px',
      fontWeight: 700,
      color: '#F1C40F',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    }}>
      ⭐ {count}
    </div>
  );
}
