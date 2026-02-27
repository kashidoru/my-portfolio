'use client';

export function ExplainerLine() {
  return (
    <div 
      className="container py-3"
      style={{
        marginTop: '64px',
      }}
    >
      <p
        style={{
          fontFamily: 'var(--font-ui)',
          fontSize: 'calc(var(--font-size-body) * 0.85)',
          color: 'var(--color-text-muted)',
          textAlign: 'center',
        }}
      >
        This portfolio demonstrates four design systems applied to the same structure.
      </p>
    </div>
  );
}
