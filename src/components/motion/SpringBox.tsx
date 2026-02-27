"use client";

import { motion, useReducedMotion, Variants } from "framer-motion";
import { ReactNode } from "react";
import { useMode } from "@/context/ModeContext";
import { STAGGER_DELAY, SPRING_CONFIGS } from "@/types";

type StaggerKey = keyof typeof STAGGER_DELAY;
type SpringType = keyof typeof SPRING_CONFIGS;

interface SpringBoxProps {
  children: ReactNode;
  layoutId?: string;
  stagger?: StaggerKey;
  springType?: SpringType;
  className?: string;
  style?: React.CSSProperties;
}

// Optimized simple fade variants for better performance
const optimizedVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0 },
};

export function SpringBox({
  children,
  layoutId,
  stagger = "nav",
  springType = "default",
  className,
  style,
}: SpringBoxProps) {
  const { config } = useMode();
  const prefersReducedMotion = useReducedMotion();

  const springConfig = SPRING_CONFIGS[springType];
  const delay = STAGGER_DELAY[stagger];

  // Use lighter spring values for performance
  const finalSpring = {
    stiffness: Math.min(config.spring.stiffness || springConfig.stiffness, 150),
    damping: Math.max(config.spring.damping || springConfig.damping, 15),
    mass: Math.min(springConfig.mass, 1),
  };

  if (prefersReducedMotion) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      layout={!!layoutId} // Only layout when needed
      layoutId={layoutId}
      variants={optimizedVariants}
      initial="hidden"
      animate="visible"
      transition={{
        layout: layoutId
          ? {
              type: "spring",
              ...finalSpring,
              delay,
            }
          : undefined,
        opacity: { duration: 0.25, delay },
        y: {
          type: "spring",
          stiffness: finalSpring.stiffness,
          damping: finalSpring.damping,
          delay,
        },
      }}
      className={className}
      style={{
        ...style,
        willChange: layoutId ? "transform, opacity" : "opacity",
      }}
    >
      {children}
    </motion.div>
  );
}

export function FadeBox({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className={className}
      style={{ ...style, willChange: "opacity" }}
    >
      {children}
    </motion.div>
  );
}
