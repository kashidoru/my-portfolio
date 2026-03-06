"use client";

import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useEffect } from "react";

interface SplashTransitionProps {
  children: ReactNode;
}

export function SplashTransition({ children }: SplashTransitionProps) {
  return <div className="relative min-h-screen">{children}</div>;
}
