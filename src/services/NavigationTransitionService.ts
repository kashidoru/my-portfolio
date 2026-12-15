import { Mode } from "@/types";

export interface TransitionConfig {
  color: string;
  fadeOutBg: string;
  durationMs: number;
  transformStart: string;
  transformEnd: string;
  transformExit: string;
  isRadial?: boolean;
}

/**
 * Abstract strategy defining how a mode transition animates its overlay.
 */
abstract class BaseTransitionStrategy {
  protected abstract getConfig(): TransitionConfig;

  public prepareOverlay(overlay: HTMLDivElement): void {
    const cfg = this.getConfig();
    overlay.style.display = "block";
    overlay.style.background = cfg.color;
    overlay.style.opacity = "1";
    overlay.style.transition = "none";
    overlay.style.clipPath = "none";
    overlay.style.transform = "none";
    overlay.style.transformOrigin = "center";

    if (cfg.isRadial) {
      overlay.style.clipPath = "circle(0% at 50% 50%)";
      return;
    }

    overlay.style.transform = cfg.transformStart;
    overlay.style.transformOrigin =
      cfg.transformStart.includes("scaleY") ? "center top" : "left center";
  }

  public animateIn(overlay: HTMLDivElement): number {
    const cfg = this.getConfig();
    void overlay.offsetHeight;

    if (cfg.isRadial) {
      overlay.style.transition = `clip-path ${cfg.durationMs}ms cubic-bezier(0.4, 0, 0.2, 1)`;
      overlay.style.clipPath = "circle(150% at 50% 50%)";
      return cfg.durationMs;
    }

    overlay.style.transition = `transform ${cfg.durationMs}ms cubic-bezier(0.4, 0, 0.2, 1)`;
    overlay.style.transform = cfg.transformEnd;
    return cfg.durationMs;
  }

  public animateOut(overlay: HTMLDivElement): number {
    const cfg = this.getConfig();
    const outDuration = Math.max(160, Math.round(cfg.durationMs * 0.85));

    if (cfg.isRadial) {
      overlay.style.transition = `clip-path ${outDuration}ms ease-out, opacity ${outDuration}ms ease-out`;
      overlay.style.clipPath = "circle(0% at 50% 50%)";
      overlay.style.opacity = "0";
      return outDuration;
    }

    overlay.style.transformOrigin = cfg.transformExit.includes("scaleY")
      ? "center bottom"
      : "right center";
    overlay.style.transition = `transform ${outDuration}ms cubic-bezier(0.4, 0, 0.2, 1)`;
    overlay.style.transform = cfg.transformExit;
    return outDuration;
  }
}

class AdvertisingTransitionStrategy extends BaseTransitionStrategy {
  protected getConfig(): TransitionConfig {
    return {
      color: "#e8450a",
      fadeOutBg: "#080807",
      durationMs: 220,
      transformStart: "scaleX(0)",
      transformEnd: "scaleX(1)",
      transformExit: "scaleX(0)",
    };
  }
}

class BrandTransitionStrategy extends BaseTransitionStrategy {
  protected getConfig(): TransitionConfig {
    return {
      color: "#c0622f",
      fadeOutBg: "#f5f2ec",
      durationMs: 240,
      transformStart: "scaleY(0)",
      transformEnd: "scaleY(1)",
      transformExit: "scaleY(0)",
    };
  }
}

class CorporateTransitionStrategy extends BaseTransitionStrategy {
  protected getConfig(): TransitionConfig {
    return {
      color: "#2563eb",
      fadeOutBg: "#f1f5f9",
      durationMs: 210,
      transformStart: "scaleX(0)",
      transformEnd: "scaleX(1)",
      transformExit: "scaleX(0)",
    };
  }
}

class EcommerceTransitionStrategy extends BaseTransitionStrategy {
  protected getConfig(): TransitionConfig {
    return {
      color: "#00e5a0",
      fadeOutBg: "#111410",
      durationMs: 240,
      transformStart: "none",
      transformEnd: "none",
      transformExit: "none",
      isRadial: true,
    };
  }
}

/**
 * Coordinates reliable screen transitions and guarantees overlay cleanup.
 */
class NavigationTransitionService {
  private readonly overlayId = "portfolio-tx-overlay";
  private isRunning = false;

  private readonly strategies: Record<Mode, BaseTransitionStrategy> = {
    advertising: new AdvertisingTransitionStrategy(),
    brand: new BrandTransitionStrategy(),
    corporate: new CorporateTransitionStrategy(),
    ecommerce: new EcommerceTransitionStrategy(),
    public: new BrandTransitionStrategy(),
  };

  private getOrCreateOverlay(): HTMLDivElement {
    let overlay = document.getElementById(this.overlayId) as HTMLDivElement | null;
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = this.overlayId;
      overlay.style.cssText = [
        "position: fixed",
        "inset: 0",
        "z-index: 9999",
        "pointer-events: none",
        "display: none",
        "opacity: 0",
      ].join(";");
      document.body.appendChild(overlay);
    }
    return overlay;
  }

  private resetOverlay(overlay: HTMLDivElement): void {
    overlay.style.transition = "none";
    overlay.style.opacity = "0";
    overlay.style.transform = "none";
    overlay.style.clipPath = "none";
    overlay.style.display = "none";
  }

  private wait(ms: number): Promise<void> {
    return new Promise((resolve) => {
      window.setTimeout(resolve, ms);
    });
  }

  private waitForPath(targetPath: string, timeoutMs: number): Promise<void> {
    return new Promise((resolve) => {
      const start = Date.now();
      const check = () => {
        if (
          window.location.pathname === targetPath ||
          Date.now() - start >= timeoutMs
        ) {
          resolve();
          return;
        }
        window.requestAnimationFrame(check);
      };
      check();
    });
  }

  public async runTransition(params: {
    targetMode: Mode;
    targetPath: string;
    onApplyState: () => void;
    onNavigate?: () => void;
  }): Promise<void> {
    if (typeof window === "undefined") {
      params.onApplyState();
      params.onNavigate?.();
      return;
    }

    if (this.isRunning) {
      params.onApplyState();
      params.onNavigate?.();
      return;
    }

    this.isRunning = true;
    const overlay = this.getOrCreateOverlay();
    const strategy = this.strategies[params.targetMode] ?? this.strategies.brand;

    try {
      strategy.prepareOverlay(overlay);
      const inDuration = strategy.animateIn(overlay);
      await this.wait(inDuration + 20);

      params.onApplyState();

      if (params.onNavigate) {
        params.onNavigate();
        await this.waitForPath(params.targetPath, 300);
      } else {
        await this.wait(40);
      }

      const outDuration = strategy.animateOut(overlay);
      await this.wait(outDuration + 20);
    } finally {
      this.resetOverlay(overlay);
      this.isRunning = false;
    }
  }
}

export const navigationTransitionService = new NavigationTransitionService();
