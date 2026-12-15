"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ReactNode, useCallback } from "react";
import { navigationTransitionService } from "@/services/NavigationTransitionService";
import { Mode } from "@/types";

interface TransitionLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  onMouseEnter?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  onMouseLeave?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  transitionMode?: Mode;
}

/**
 * Navigation link that performs a clean, guaranteed transition between primary routes.
 */
export function TransitionLink({
  href,
  children,
  className,
  style,
  onClick,
  onMouseEnter,
  onMouseLeave,
  transitionMode = "brand",
}: TransitionLinkProps) {
  const router = useRouter();

  const handleClick = useCallback(
    async (e: React.MouseEvent<HTMLAnchorElement>) => {
      onClick?.(e);
      if (e.defaultPrevented || typeof window === "undefined") return;

      const currentPath = window.location.pathname;
      if (currentPath === href) return;

      const isCrossSection =
        href === "/start" ||
        href === "/systems" ||
        href === "/" ||
        href.startsWith("/systems/");

      if (!isCrossSection) return;

      e.preventDefault();

      await navigationTransitionService.runTransition({
        targetMode: transitionMode,
        targetPath: href,
        onApplyState: () => {},
        onNavigate: () => {
          router.push(href, { scroll: true });
        },
      });
    },
    [href, onClick, router, transitionMode],
  );

  return (
    <Link
      href={href}
      onClick={handleClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={className}
      style={style}
    >
      {children}
    </Link>
  );
}
