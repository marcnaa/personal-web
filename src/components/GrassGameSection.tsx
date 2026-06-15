import { useEffect, useMemo, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { Link } from "react-router-dom";
import type { SiteContent } from "../data/siteContent";
import type { GameControl, GrassGameHandle } from "../game/grassClimber";

type GrassGameSectionProps = {
  content: SiteContent["game"];
  href?: string;
};

function seededRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

type GrassBlade = { d: string; strokeWidth: number; opacity: number };

function generateGrassBlades(variant: "back" | "middle" | "front"): GrassBlade[] {
  const cfg = {
    back: { count: 420, hMin: 10, hMax: 44, seed: 41_001, width: 0.65 },
    middle: { count: 520, hMin: 12, hMax: 58, seed: 41_002, width: 0.78 },
    front: { count: 620, hMin: 14, hMax: 96, seed: 41_003, width: 0.92 },
  }[variant];

  const rand = seededRandom(cfg.seed);
  const blades: GrassBlade[] = [];

  for (let i = 0; i < cfg.count; i++) {
    const t = (i + rand() * 0.85) / cfg.count;
    const x = t * 1200 + (rand() - 0.5) * 5;
    const h = cfg.hMin + rand() * (cfg.hMax - cfg.hMin);
    const tilt = (rand() - 0.5) * 14;
    const topY = 180 - h;
    const bend = (rand() - 0.5) * 5;
    const midY = 180 - h * 0.52 + bend;
    const cx = x + tilt * 0.5 + (rand() - 0.5) * 3;
    const d = `M${x.toFixed(1)} 180 Q${cx.toFixed(1)} ${midY.toFixed(1)} ${(x + tilt).toFixed(1)} ${topY.toFixed(1)}`;
    const strokeWidth = cfg.width * (0.7 + rand() * 0.65);
    const opacity = 0.55 + rand() * 0.45;
    blades.push({ d, strokeWidth, opacity });
  }

  return blades;
}

function GrassLayer({ variant }: { variant: "back" | "middle" | "front" }) {
  const blades = useMemo(() => generateGrassBlades(variant), [variant]);

  return (
    <svg className={`grass-svg grass-svg--${variant}`} viewBox="0 0 1200 180" preserveAspectRatio="none" aria-hidden="true">
      {blades.map((blade, i) => (
        <path
          key={`${variant}-${i}`}
          className="grass-blade"
          d={blade.d}
          strokeWidth={blade.strokeWidth}
          strokeOpacity={blade.opacity}
        />
      ))}
    </svg>
  );
}

export function GrassGameSection({ content, href }: GrassGameSectionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [teaserCollapsed, setTeaserCollapsed] = useState(false);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [gameOverScore, setGameOverScore] = useState<number | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const gameMountRef = useRef<HTMLDivElement>(null);
  const gamePanelRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const gameHandleRef = useRef<GrassGameHandle | null>(null);
  const scrollAdjustFrameRef = useRef<number | null>(null);
  const isOpening = isOpen && !teaserCollapsed;

  useEffect(() => {
    return () => {
      if (scrollAdjustFrameRef.current !== null) {
        window.cancelAnimationFrame(scrollAdjustFrameRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isOpen || !gameMountRef.current) {
      return;
    }

    let disposed = false;
    let currentGame: GrassGameHandle | null = null;
    setStatus("loading");
    setScore(0);
    setGameOverScore(null);

    import("../game/grassClimber")
      .then(({ createGrassClimberGame }) => {
        if (disposed || !gameMountRef.current) {
          return;
        }

        currentGame = createGrassClimberGame({
          parent: gameMountRef.current,
          onReady: () => setStatus("ready"),
          onScore: (nextScore) => {
            setScore(nextScore);
            setBestScore((currentBest) => Math.max(currentBest, nextScore));
          },
          onGameOver: (finalScore) => {
            setScore(finalScore);
            setBestScore((currentBest) => Math.max(currentBest, finalScore));
            setGameOverScore(finalScore);
          },
        });
        gameHandleRef.current = currentGame;
      })
      .catch(() => setStatus("error"));

    return () => {
      disposed = true;
      currentGame?.destroy();

      if (gameHandleRef.current === currentGame) {
        gameHandleRef.current = null;
      }
    };
  }, [isOpen, resetKey]);

  useEffect(() => {
    if (!isOpen) {
      setTeaserCollapsed(false);
      return;
    }

    const id = window.setTimeout(() => setTeaserCollapsed(true), 760);
    return () => window.clearTimeout(id);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    let observer: IntersectionObserver | null = null;
    const showDelay = window.setTimeout(() => {
      const el = sectionRef.current;
      if (!el) {
        return;
      }

      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) {
            setIsOpen(false);
          }
        },
        { root: null, threshold: 0, rootMargin: "0px" },
      );
      observer.observe(el);
    }, 400);

    return () => {
      window.clearTimeout(showDelay);
      observer?.disconnect();
    };
  }, [isOpen]);

  const openGame = (event: MouseEvent<HTMLButtonElement>) => {
    event.currentTarget.blur();
    setIsOpen(true);

    if (scrollAdjustFrameRef.current !== null) {
      window.cancelAnimationFrame(scrollAdjustFrameRef.current);
    }

    const fitPanelIntoView = () => {
      scrollAdjustFrameRef.current = null;

      const panel = gamePanelRef.current;
      if (!panel) {
        return;
      }

      const rect = panel.getBoundingClientRect();
      const bottomGap = 24;
      const overflow = rect.bottom - (window.innerHeight - bottomGap);

      if (overflow <= 0) {
        return;
      }

      window.scrollBy({
        top: Math.min(overflow, 140),
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    };

    scrollAdjustFrameRef.current = window.requestAnimationFrame(() => {
      scrollAdjustFrameRef.current = window.requestAnimationFrame(fitPanelIntoView);
    });
  };

  const setControl = (control: GameControl, active: boolean) => {
    gameHandleRef.current?.sendInput(control, active);
  };

  const restartGame = () => {
    setGameOverScore(null);
    setResetKey((key) => key + 1);
  };

  const bindControl = (control: GameControl) => ({
    draggable: false,
    onContextMenu: (event: MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
    },
    onPointerDown: (event: PointerEvent<HTMLButtonElement>) => {
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      setControl(control, true);
    },
    onPointerMove: (event: PointerEvent<HTMLButtonElement>) => {
      event.preventDefault();
    },
    onPointerUp: (event: PointerEvent<HTMLButtonElement>) => {
      event.preventDefault();
      setControl(control, false);
    },
    onPointerCancel: () => setControl(control, false),
    onPointerLeave: () => setControl(control, false),
  });

  return (
    <section
      ref={sectionRef}
      className={[
        "grass-section",
        isOpen ? "is-open" : "",
        isOpening ? "is-opening" : "",
        teaserCollapsed ? "is-settled" : "",
        gameOverScore !== null ? "is-game-over" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      data-theme-zone="light"
    >
      <div className={`grass-teaser ${teaserCollapsed ? "is-collapsed" : ""}`}>
        <div className="grass-skyline" aria-hidden="true">
          <span className="meadow-cloud meadow-cloud--one" />
          <span className="meadow-cloud meadow-cloud--two" />
          <GrassLayer variant="back" />
          <GrassLayer variant="middle" />
          <GrassLayer variant="front" />
        </div>
        <div className="section-inner grass-teaser__content" data-reveal>
          <p className="section-kicker">{content.kicker}</p>
          <h2>{content.headline}</h2>
          <p>{content.body}</p>
          {href ? (
            <Link className="grass-button" to={href}>
              {content.buttonLabel}
            </Link>
          ) : (
            <button className="grass-button" type="button" onClick={openGame}>
              {content.buttonLabel}
            </button>
          )}
        </div>
      </div>

      {href ? null : (
      <div className="grass-game-panel" ref={gamePanelRef} aria-hidden={!isOpen}>
        <div className="grass-game-toolbar">
          <div className="grass-scoreboard" aria-live="polite">
            <span>
              {content.scoreLabel}
              <strong>{score}</strong>
            </span>
            <span>
              {content.bestLabel}
              <strong>{bestScore}</strong>
            </span>
          </div>

          <div className="grass-game-hud-actions">
            <button className="restart-button" type="button" onClick={restartGame}>
              {content.restartLabel}
            </button>
          </div>
        </div>

        <div className="grass-game-canvas">
          <div className="grass-game-mount" ref={gameMountRef} />
          {status === "loading" ? <p className="grass-game-status">{content.loadingLabel}</p> : null}
          {status === "error" ? <p className="grass-game-status">{content.errorLabel}</p> : null}
          {gameOverScore !== null ? (
            <div className="grass-game-over" role="status" aria-live="polite">
              <div className="grass-game-over__panel">
                <p>{content.gameOverTitle}</p>
                <span>{content.finalScoreLabel}</span>
                <strong>{gameOverScore}</strong>
                <button className="restart-button" type="button" onClick={restartGame}>
                  {content.retryLabel}
                </button>
              </div>
            </div>
          ) : null}
        </div>

        <div className="grass-game-footer">
          <div className="touch-controls" aria-hidden="true">
            <button type="button" {...bindControl("left")}>
              ←
            </button>
            <button type="button" {...bindControl("right")}>
              →
            </button>
          </div>
        </div>
      </div>
      )}
    </section>
  );
}
