'use client';

import { useMode } from '@/context/ModeContext';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'secondary';
}

export function Button({ children, onClick, href, variant = 'primary' }: ButtonProps) {
  const { mode } = useMode();

  const isAdvertising = mode === 'advertising';
  const isPublic = mode === 'public';

  const Component = href ? 'a' : 'button';

  return (
    <Component
      href={href}
      onClick={onClick}
      className="inline-flex items-center justify-center font-medium transition-all"
      style={{
        fontFamily: 'var(--font-ui)',
        fontSize: isAdvertising ? '16px' : 'var(--font-size-body)',
        fontWeight: isAdvertising ? 900 : 600,
        padding: isAdvertising ? '20px 40px' : isPublic ? '16px 24px' : '14px 28px',
        backgroundColor: variant === 'primary' ? 'var(--color-primary)' : 'transparent',
        color: variant === 'primary' ? 'var(--color-bg)' : 'var(--color-primary)',
        border: variant === 'primary' ? 'none' : `2px solid var(--color-primary)`,
        borderRadius: 'var(--radius-button)',
        textTransform: isAdvertising ? 'uppercase' : 'none',
        letterSpacing: isAdvertising ? '0.02em' : '0',
        cursor: 'pointer',
        textDecoration: 'none',
      }}
    >
      {children}
    </Component>
  );
}
