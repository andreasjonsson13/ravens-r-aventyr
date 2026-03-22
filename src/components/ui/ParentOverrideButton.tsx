interface ParentOverrideButtonProps {
  onApprove: () => void;
}

export function ParentOverrideButton({ onApprove }: ParentOverrideButtonProps) {
  return (
    <button
      onClick={onApprove}
      style={{
        background: 'rgba(255,255,255,0.8)',
        border: '2px dashed #aaa',
        borderRadius: '14px',
        padding: '12px 24px',
        fontSize: '16px',
        color: '#666',
        cursor: 'pointer',
        fontFamily: 'inherit',
        WebkitTapHighlightColor: 'transparent',
      }}
    >
      👍 Godkänn
    </button>
  );
}
