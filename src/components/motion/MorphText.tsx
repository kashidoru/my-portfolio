'use client';

import { motion, AnimatePresence } from 'framer-motion';

interface MorphTextProps {
  value: string;
  className?: string;
  style?: React.CSSProperties;
}

export function MorphText({ value, className, style }: MorphTextProps) {
  return (
    <span className={`relative inline-block overflow-hidden ${className || ''}`} style={style}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
          className="inline-block"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

interface MorphHeadingProps {
  children: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  style?: React.CSSProperties;
}

export function MorphHeading({ children, as: Component = 'h2', className, style }: MorphHeadingProps) {
  return (
    <Component className={`relative overflow-hidden ${className || ''}`} style={style}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={children}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className="inline-block"
        >
          {children}
        </motion.span>
      </AnimatePresence>
    </Component>
  );
}
