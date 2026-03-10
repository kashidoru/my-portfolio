"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ReactNode, useCallback, useEffect } from "react";

let isNavigating = false;
let overlayEl: HTMLDivElement | null = null;

function getOverlay(): HTMLDivElement {
  if (!overlayEl) {
    overlayEl = document.createElement("div");
    overlayEl.style.cssText = `
      position: fixed;
      inset: 0;
      z-index: 9999;
      pointer-events: none;
      display: none;
    `;
    document.body.appendChild(overlayEl);
  }
  return overlayEl;
}

export function TransitionLink({
  href,
  children,
  className,
  style,
  onClick,
  onMouseEnter,
  onMouseLeave,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  onClick?: (e: React.MouseEvent) => void;
  onMouseEnter?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  onMouseLeave?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  const router = useRouter();

  useEffect(() => {
    getOverlay();
  }, []);

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      onClick?.(e);
      const current = window.location.pathname;
      const isTransition =
        (current === "/" && href === "/systems") ||
        (current === "/systems" && href === "/");

      if (!isTransition) return;
      e.preventDefault();
      if (isNavigating) return;

      isNavigating = true;
      const isForward = href === "/systems";
      const isDark = href === "/systems";
      const bgColor = isDark ? "#0b1220" : "#f9f8f6";

      const overlay = getOverlay();

      // Create destination page underneath
      overlay.innerHTML = `
        <div id="dest-bg" style="
          position: absolute;
          inset: 0;
          background-color: ${bgColor};
          z-index: 1;
        "></div>
        <div id="text-layer" style="
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          z-index: 10;
          opacity: 0;
          transition: opacity 0.6s ease;
        ">
          <p style="
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 0.3em;
            margin-bottom: 16px;
            color: ${isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.4)"};
            font-family: system-ui, sans-serif;
          ">${isForward ? "Entering" : "Returning to"}</p>
          <h2 style="
            font-size: clamp(48px, 8vw, 80px);
            font-weight: 500;
            letter-spacing: -0.03em;
            color: ${isDark ? "#fff" : "#111"};
            font-family: var(--font-instrument), Georgia, serif;
          ">${isForward ? "Systems" : "Portfolio"}</h2>
        </div>
      `;

      // Create 3 SVG wave layers - much wider so tails extend beyond screen
      const waveConfigs = [
        { width: 2500, delay: 0, opacity: 1 },
        { width: 3000, delay: 150, opacity: 0.85 },
        { width: 3500, delay: 300, opacity: 0.7 },
      ];

      const waves: SVGElement[] = [];

      waveConfigs.forEach((config, i) => {
        const wave = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "svg",
        );
        wave.setAttribute("width", `${config.width}`);
        wave.setAttribute("height", "100%");
        wave.setAttribute("viewBox", `0 0 ${config.width} 100`);
        wave.setAttribute("preserveAspectRatio", "none");
        wave.style.cssText = `
          position: absolute;
          top: 0;
          ${isForward ? "right: 0" : "left: 0"};
          height: 100%;
          z-index: ${2 + i};
          opacity: ${config.opacity};
          transform: translateX(${isForward ? "100%" : "-100%"});
          will-change: transform;
        `;

        const path = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "path",
        );
        // Deep S-wave curve - tail extends far left so straight edge is off-screen
        const d = isForward
          ? `M${config.width},0 L${config.width},100 L${config.width * 0.2},100 C${config.width * 0.05},100 ${config.width * 0.05},88 ${config.width * 0.15},76 C${config.width * 0.25},64 ${config.width * 0.25},58 ${config.width * 0.15},52 C${config.width * 0.05},46 ${config.width * 0.05},30 ${config.width * 0.15},20 C${config.width * 0.25},10 ${config.width * 0.25},0 ${config.width * 0.2},0 Z`
          : `M0,0 L0,100 L${config.width * 0.8},100 C${config.width * 0.95},100 ${config.width * 0.95},88 ${config.width * 0.85},76 C${config.width * 0.75},64 ${config.width * 0.75},58 ${config.width * 0.85},52 C${config.width * 0.95},46 ${config.width * 0.95},30 ${config.width * 0.85},20 C${config.width * 0.75},10 ${config.width * 0.75},0 ${config.width * 0.8},0 Z`;

        path.setAttribute("d", d);
        path.setAttribute("fill", isDark ? "#f9f8f6" : "#0b1220");
        wave.appendChild(path);
        overlay.appendChild(wave);
        waves.push(wave);
      });

      const textLayer = overlay.querySelector("#text-layer") as HTMLElement;

      // Show overlay
      overlay.style.display = "";
      void overlay.offsetHeight;

      // Animate waves in (cover the page) - sweep across screen
      requestAnimationFrame(() => {
        waves.forEach((wave, i) => {
          // Forward: start off-screen right, sweep left across the screen
          // Backward: start off-screen left, sweep right across the screen
          const sweepX = isForward ? "-300vw" : "300vw";
          wave.style.transition = `transform 2.5s cubic-bezier(0.25, 0.1, 0.25, 1) ${waveConfigs[i].delay}ms`;
          wave.style.transform = `translateX(${sweepX})`;
        });
      });

      // Show text when waves finish covering the screen
      setTimeout(() => {
        if (textLayer) textLayer.style.opacity = "1";
      }, 1400);

      // Navigate while screen is fully covered (no blink)
      setTimeout(() => {
        router.push(href);
      }, 2200);

      // Exit - fade out overlay smoothly to reveal new page
      setTimeout(() => {
        // Fade out text
        if (textLayer) {
          textLayer.style.transition = "opacity 0.4s ease";
          textLayer.style.opacity = "0";
        }

        // Sweep waves out quickly
        waves.forEach((wave, i) => {
          const exitX = isForward ? "-800vw" : "800vw";
          wave.style.transition = `transform 0.8s cubic-bezier(0.25, 0.1, 0.25, 1)`;
          wave.style.transform = `translateX(${exitX})`;
        });

        // Fade out entire overlay to reveal new page smoothly
        overlay.style.transition = "opacity 0.6s ease";
        overlay.style.opacity = "0";

        // Hide overlay after fade completes and reset
        setTimeout(() => {
          overlay.style.display = "none";
          overlay.style.opacity = "1";
          overlay.style.transition = "";
          isNavigating = false;
        }, 700);
      }, 3500);
    },
    [href, router],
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
