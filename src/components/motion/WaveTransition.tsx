"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";

interface WaveTransitionProps {
  children: ReactNode;
}

// Generate wave path points
function generateWavePath(width: number, height: number, amplitude: number, phase: number = 0): string {
  const points: string[] = [];
  const steps = 20;
  
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * width;
    const y = height / 2 + Math.sin((i / steps) * Math.PI * 2 + phase) * amplitude;
    points.push(`${i === 0 ? 'M' : 'L'} ${x} ${y}`);
  }
  
  // Close the path
  points.push(`L ${width} ${height} L 0 ${height} Z`);
  return points.join(" ");
}

export function WaveTransition({ children }: WaveTransitionProps) {
  const pathname = usePathname();
  const isSystems = pathname === "/systems";
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [direction, setDirection] = useState<"forward" | "backward">("forward");

  useEffect(() => {
    // Determine transition direction
    if (isSystems) {
      setDirection("forward"); // Portfolio -> Systems (right to left wave)
    } else {
      setDirection("backward"); // Systems -> Portfolio (left to right wave)
    }
    
    setIsTransitioning(true);
    const timer = setTimeout(() => setIsTransitioning(false), 800);
    return () => clearTimeout(timer);
  }, [pathname, isSystems]);

  const waveVariants = {
    initial: (direction: "forward" | "backward") => ({
      x: direction === "forward" ? "100%" : "-100%",
      scaleX: 1,
    }),
    animate: {
      x: "0%",
      scaleX: 1,
    },
    exit: (direction: "forward" | "backward") => ({
      x: direction === "forward" ? "-100%" : "100%",
      scaleX: 1,
    }),
  };

  // Secondary wave for depth effect
  const secondaryWaveVariants = {
    initial: (direction: "forward" | "backward") => ({
      x: direction === "forward" ? "100%" : "-100%",
    }),
    animate: {
      x: "0%",
    },
    exit: (direction: "forward" | "backward") => ({
      x: direction === "forward" ? "-100%" : "100%",
    }),
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Main Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: isTransitioning ? 0 : 1,
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="relative z-10"
        >
          {children}
        </motion.div>
      </AnimatePresence>

      {/* Wave Transition Overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <>
            {/* Primary Wave - Ocean Blue */}
            <motion.div
              custom={direction}
              variants={waveVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ 
                duration: 0.8, 
                ease: [0.4, 0, 0.2, 1],
                delay: 0,
              }}
              className="fixed inset-0 z-50 pointer-events-none"
              style={{ willChange: "transform" }}
            >
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="waveGradient1" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#1e40af" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
                {/* Animated wave path */}
                <motion.path
                  d="M0,50 Q25,30 50,50 T100,50 L100,100 L0,100 Z"
                  fill="url(#waveGradient1)"
                  animate={{
                    d: [
                      "M0,50 Q25,30 50,50 T100,50 L100,100 L0,100 Z",
                      "M0,50 Q25,70 50,50 T100,50 L100,100 L0,100 Z",
                      "M0,50 Q25,30 50,50 T100,50 L100,100 L0,100 Z",
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{ transform: "scaleY(2)" }}
                />
              </svg>
              {/* Solid fill behind wave */}
              <div className="absolute inset-0 bg-gradient-to-b from-blue-800 to-blue-600" 
                style={{ 
                  clipPath: "polygon(0 50%, 100% 50%, 100% 100%, 0 100%)",
                  transform: "scaleY(2)",
                }} 
              />
            </motion.div>

            {/* Secondary Wave - Lighter Blue for depth */}
            <motion.div
              custom={direction}
              variants={secondaryWaveVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ 
                duration: 0.7, 
                ease: [0.4, 0, 0.2, 1],
                delay: 0.1,
              }}
              className="fixed inset-0 z-40 pointer-events-none"
              style={{ willChange: "transform" }}
            >
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="waveGradient2" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#60a5fa" />
                    <stop offset="100%" stopColor="#93c5fd" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M0,55 Q30,35 60,55 T120,55 L120,100 L0,100 Z"
                  fill="url(#waveGradient2)"
                  animate={{
                    d: [
                      "M0,55 Q30,35 60,55 T120,55 L120,100 L0,100 Z",
                      "M0,55 Q30,75 60,55 T120,55 L120,100 L0,100 Z",
                      "M0,55 Q30,35 60,55 T120,55 L120,100 L0,100 Z",
                    ],
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.3,
                  }}
                  style={{ transform: "scaleY(1.8)" }}
                />
              </svg>
            </motion.div>

            {/* Third Wave - White foam effect */}
            <motion.div
              custom={direction}
              variants={secondaryWaveVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ 
                duration: 0.6, 
                ease: [0.4, 0, 0.2, 1],
                delay: 0.2,
              }}
              className="fixed inset-0 z-30 pointer-events-none"
              style={{ willChange: "transform" }}
            >
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M0,60 Q35,45 70,60 T140,60 L140,100 L0,100 Z"
                  fill="rgba(255,255,255,0.3)"
                  animate={{
                    d: [
                      "M0,60 Q35,45 70,60 T140,60 L140,100 L0,100 Z",
                      "M0,60 Q35,75 70,60 T140,60 L140,100 L0,100 Z",
                      "M0,60 Q35,45 70,60 T140,60 L140,100 L0,100 Z",
                    ],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5,
                  }}
                  style={{ transform: "scaleY(1.6)" }}
                />
              </svg>
            </motion.div>

            {/* Loading Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
            >
              <div className="text-white text-lg font-medium tracking-wider">
                {isSystems ? "Loading Design System..." : "Returning to Portfolio..."}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
