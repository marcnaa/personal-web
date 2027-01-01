import { useCallback, useEffect, useRef, useState } from "react";
import type { SiteContent } from "../data/siteContent";
import type { Best, GameHint, GameResult, GameState, GrassGame } from "../game/grassGame";

type GrassGameSectionProps = {
  content: SiteContent["game"];
};

const BEST_KEY = "grass-best";

function readBest(): Best {
  try {
    const { score, metres } = JSON.parse(localStorage.getItem(BEST_KEY) ?? "{}");
    return { score: Number(score) || 0, metres: Number(metres) || 0 };
  } catch {
    return { score: 0, metres: 0 };
  }
}

export function GrassGameSection({ content }: GrassGameSectionProps) {
  const [state, setState] = useState<GameState>("idle");
  const [best, setBest] = useState<Best>({ score: 0, metres: 0 });
  const [result, setResult] = useState<(GameResult & { isBest: boolean }) | null>(null);
  const [hint, setHint] = useState<"controls" | GameHint | null>(null);
  const [isNight, setIsNight] = useState(false);
  const [isDrawn, setIsDrawn] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scoreRef = useRef<HTMLSpanElement>(null);
  const primaryRef = useRef<HTMLButtonElement>(null);
  const gameRef = useRef<GrassGame | null>(null);
  const wantsToPlay = useRef(false);
  const bestLabel = content.bestLabel;

  const play = useCallback(() => {
    if (!gameRef.current) {
      // Still loading: starts as soon as it is there.
      wantsToPlay.current = true;
      return;
    }
    const isCalm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    sectionRef.current?.scrollIntoView({ block: "end", behavior: isCalm ? "auto" : "smooth" });
    setHint("controls");
    gameRef.current.start();
  }, []);

  useEffect(() => {
    const section = sectionRef.current!;
    let isGone = false;
    const saved = readBest();
    setBest(saved);

    const load = async () => {
      const { createGrassGame } = await import("../game/grassGame");
      if (isGone || !canvasRef.current) {
        return;
      }
      let top = saved;
      gameRef.current = createGrassGame({
        canvas: canvasRef.current,
        surface: section,
        best: saved,
        bestLabel,
        onScore: (score) => {
          if (scoreRef.current) {
            scoreRef.current.textContent = String(score);
          }
        },
        onState: (next, ending) => {
          setState(next);
          if (ending) {
            setResult({ ...ending, isBest: ending.score > top.score });
            top = { score: Math.max(top.score, ending.score), metres: Math.max(top.metres, ending.metres) };
            setBest(top);
            try {
              localStorage.setItem(BEST_KEY, JSON.stringify(top));
            } catch {
              // Private windows may not keep it.
            }
          }
        },
        onNight: setIsNight,
        onHint: setHint,
      });
      setIsDrawn(true);
      if (wantsToPlay.current) {
        wantsToPlay.current = false;
        play();
      }
    };

    // The game is only downloaded when the end of the page is near.
    const nearby = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          nearby.disconnect();
          load().catch(() => {});
        }
      },
      { rootMargin: "900px" },
    );
    nearby.observe(section);
    section.addEventListener("goat", play);

    return () => {
      isGone = true;
      nearby.disconnect();
      section.removeEventListener("goat", play);
      gameRef.current?.destroy();
      gameRef.current = null;
    };
  }, [bestLabel, play]);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-playing", state !== "idle");
    if (state === "paused" || state === "over") {
      primaryRef.current?.focus({ preventScroll: true });
    }
    return () => document.documentElement.removeAttribute("data-playing");
  }, [state]);

  useEffect(() => {
    const id = hint ? window.setTimeout(() => setHint(null), 3600) : 0;
    return () => window.clearTimeout(id);
  }, [hint]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") {
        return;
      }
      if (state === "playing") {
        gameRef.current?.pause();
      } else if (state === "paused") {
        gameRef.current?.resume();
      } else if (state === "over") {
        gameRef.current?.leave();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [state]);

  return (
    <section
      ref={sectionRef}
      className="grass-section"
      id="game"
      data-state={state}
      data-theme-zone={isNight ? "dark" : "light"}
      aria-labelledby="grass-title"
    >
      <canvas
        ref={canvasRef}
        className={`grass-canvas ${isDrawn ? "is-drawn" : ""}`}
        role="img"
        aria-label={content.canvasLabel}
      />

      <div className="grass-intro" inert={state !== "idle"}>
        <h2 id="grass-title">{content.headline}</h2>
        <p>{content.body}</p>
        <button className="grass-button" type="button" onClick={play}>
          {content.playLabel}
        </button>
      </div>

      <div className="grass-hud">
        <span className="grass-hud__best">{best.score > 0 ? `${content.bestLabel} ${best.score}` : null}</span>
        <span className="grass-hud__score" ref={scoreRef} aria-hidden="true">
          0
        </span>
        <button
          className="grass-hud__pause"
          type="button"
          aria-label={content.pauseLabel}
          onClick={() => gameRef.current?.pause()}
        >
          <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
            <rect x="3" y="2" width="3.4" height="12" rx="1.2" />
            <rect x="9.6" y="2" width="3.4" height="12" rx="1.2" />
          </svg>
        </button>
      </div>

      {state === "playing" && hint ? (
        <p className="grass-hint" key={hint}>
          {hint === "controls" ? (
            <>
              <span className="grass-hint__pointer">{content.controls.pointer}</span>
              <span className="grass-hint__touch">{content.controls.touch}</span>
            </>
          ) : (
            content.hints[hint]
          )}
        </p>
      ) : null}

      {state === "paused" ? (
        <div className="grass-dialog">
          <div className="grass-card" role="dialog" aria-label={content.pausedTitle}>
            <h3>{content.pausedTitle}</h3>
            <div className="grass-card__actions">
              <button className="grass-button" type="button" ref={primaryRef} onClick={() => gameRef.current?.resume()}>
                {content.resumeLabel}
              </button>
              <button
                className="grass-button grass-button--quiet"
                type="button"
                onClick={() => gameRef.current?.leave()}
              >
                {content.leaveLabel}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {state === "over" && result ? (
        <div className="grass-dialog">
          <div className="grass-card" role="dialog" aria-label={content.gameOverTitle}>
            <h3>{content.gameOverTitle}</h3>
            <strong className="grass-card__score" aria-label={`${content.scoreLabel}: ${result.score}`}>
              {result.score}
            </strong>
            <p className={`grass-card__best ${result.isBest ? "is-new" : ""}`}>
              {result.isBest ? content.newBestLabel : `${content.bestLabel} ${best.score}`}
            </p>
            <dl>
              <div>
                <dt>{content.heightLabel}</dt>
                <dd>{result.metres} m</dd>
              </div>
              <div>
                <dt>{content.cloversLabel}</dt>
                <dd>{result.clovers}</dd>
              </div>
            </dl>
            <div className="grass-card__actions">
              <button className="grass-button" type="button" ref={primaryRef} onClick={play}>
                {content.retryLabel}
              </button>
              <button
                className="grass-button grass-button--quiet"
                type="button"
                onClick={() => gameRef.current?.leave()}
              >
                {content.leaveLabel}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
