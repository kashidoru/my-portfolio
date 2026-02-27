"use client";

import { motion } from "framer-motion";
import { 
  Rocket, 
  Building2, 
  Zap,
  Database,
  TrendingUp,
  Clock
} from "lucide-react";

interface Stat {
  icon: React.ReactNode;
  value: string;
  label: string;
  color: string;
}

const stats: Stat[] = [
  { icon: <Rocket className="w-4 h-4" />, value: "2", label: "Systems Deployed", color: "#3b82f6" },
  { icon: <Building2 className="w-4 h-4" />, value: "1", label: "Govt Internship", color: "#10b981" },
  { icon: <Zap className="w-4 h-4" />, value: "12", label: "API Endpoints", color: "#f59e0b" },
  { icon: <Database className="w-4 h-4" />, value: "15+", label: "DB Models", color: "#8b5cf6" },
];

export function StatsBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full py-4 border-y"
      style={{ borderColor: "var(--color-text-muted)" }}
    >
      <div className="flex items-center justify-between gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center gap-3"
          >
            <div 
              className="p-2 rounded-lg"
              style={{ backgroundColor: `${stat.color}15`, color: stat.color }}
            >
              {stat.icon}
            </div>
            <div>
              <div className="text-2xl font-bold leading-none">{stat.value}</div>
              <div className="text-xs opacity-60">{stat.label}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export function PinnedCTA() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="fixed bottom-6 right-6 z-40"
    >
      <div 
        className="px-4 py-3 rounded-full shadow-lg border flex items-center gap-2"
        style={{ 
          backgroundColor: "var(--color-bg)",
          borderColor: "var(--color-primary)",
        }}
      >
        <div 
          className="w-2 h-2 rounded-full animate-pulse"
          style={{ backgroundColor: "#10b981" }}
        />
        <span className="text-sm font-medium">
          Available for junior full-stack roles
        </span>
      </div>
    </motion.div>
  );
}

export function SwingingFeatureCard() {
  return (
    <motion.div
      initial={{ rotate: -5, opacity: 0 }}
      animate={{ 
        rotate: [0, -3, 0, 3, 0],
        opacity: 1,
      }}
      transition={{ 
        rotate: { duration: 4, repeat: Infinity, ease: "easeInOut" },
        opacity: { duration: 0.5 }
      }}
      className="relative"
    >
      <div 
        className="p-6 rounded-xl border shadow-xl"
        style={{ 
          backgroundColor: "var(--color-surface)",
          borderColor: "var(--color-primary)",
          transformOrigin: "top center",
        }}
      >
        <div className="flex items-start gap-4">
          <div 
            className="p-3 rounded-lg"
            style={{ backgroundColor: "var(--color-primary)", color: "var(--color-bg)" }}
          >
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold mb-1">Fast Delivery</h3>
            <p className="text-sm opacity-60">
              Library system deployed in 6 weeks with mobile app
            </p>
            <div className="flex items-center gap-2 mt-3 text-xs">
              <Clock className="w-3 h-3" />
              <span>6 weeks</span>
              <span className="opacity-40">·</span>
              <span>500+ books managed</span>
            </div>
          </div>
        </div>
        {/* String effect */}
        <div 
          className="absolute -top-8 left-1/2 -translate-x-1/2 w-0.5 h-8 opacity-30"
          style={{ backgroundColor: "var(--color-text)" }}
        />
        <div 
          className="absolute -top-10 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full"
          style={{ backgroundColor: "var(--color-text)", opacity: 0.5 }}
        />
      </div>
    </motion.div>
  );
}
