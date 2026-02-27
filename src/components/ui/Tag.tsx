'use client';

import { useMode } from '@/context/ModeContext';

interface TagProps {
  children: React.ReactNode;
}

export function Tag({ children }: TagProps) {
  const { mode } = useMode();

  const getStyles = () => {
    switch (mode) {
      case 'advertising':
        return {
          textTransform: 'uppercase' as const,
          fontSize: '12px',
          fontWeight: 700,
          letterSpacing: '0.02em',
        };
      case 'corporate':
        return {
          textTransform: 'capitalize' as const,
          fontSize: '13px',
          fontWeight: 500,
        };
      case 'public':
        return {
          textTransform: 'lowercase' as const,
          fontSize: '14px',
          fontWeight: 400,
        };
      default: // brand
        return {
          textTransform: 'lowercase' as const,
          fontSize: '13px',
          fontWeight: 500,
        };
    }
  };

  const styles = getStyles();

  return (
    <span
      className="inline-block"
      style={{
        fontFamily: 'var(--font-ui)',
        color: 'var(--color-text-muted)',
        padding: mode === 'advertising' ? '2px 0' : '4px 8px',
        backgroundColor: mode === 'advertising' ? 'transparent' : 'var(--color-surface)',
        borderRadius: 'var(--radius-button)',
        ...styles,
      }}
    >
      {children}
    </span>
  );
}
