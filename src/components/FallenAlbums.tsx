import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { AlbumEntry, SiteContent } from "../data/siteContent";
import type { AlbumPile } from "../utils/albumPile";
import { AlbumCover } from "./AlbumCover";

type FallenAlbumsProps = {
  content: SiteContent["music"]["more"];
  getLabel: (entry: AlbumEntry) => string;
  onSelect: (id: string, originRect: DOMRect) => void;
};

/** Pixels that the pointer moves before a press is a throw instead of a click. */
const DRAG_DISTANCE = 6;

/** The albums that don't have a shelf: they fall in a pile and can be thrown around. */
export function FallenAlbums({ content, getLabel, onSelect }: FallenAlbumsProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const pileRef = useRef<AlbumPile | null>(null);
  const pressRef = useRef<{ x: number; y: number; dragged: boolean } | null>(null);
  const [isLoose, setIsLoose] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) {
      return;
    }

    const isCalm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let isCancelled = false;
    let width = 0;

    const build = async (settled: boolean) => {
      const { createAlbumPile } = await import("../utils/albumPile");
      if (isCancelled) {
        return;
      }
      pileRef.current?.destroy();
      width = stage.clientWidth;
      pileRef.current = createAlbumPile(stage, Array.from(stage.querySelectorAll<HTMLElement>(".fallen-album")));
      pileRef.current.drop(settled);
      setIsLoose(true);
    };

    // They wait for someone to be looking.
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          seen.disconnect();
          void build(isCalm);
        }
      },
      { threshold: 0.35 },
    );
    seen.observe(stage);

    const resized = new ResizeObserver(() => {
      if (pileRef.current && stage.clientWidth !== width) {
        void build(true);
      }
    });
    resized.observe(stage);

    return () => {
      isCancelled = true;
      seen.disconnect();
      resized.disconnect();
      pileRef.current?.destroy();
      pileRef.current = null;
    };
  }, []);

  const pointIn = (event: PointerEvent) => {
    const rect = stageRef.current!.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const press = (event: PointerEvent<HTMLButtonElement>, index: number) => {
    pressRef.current = null;
    if (event.button !== 0 || !pileRef.current) {
      return;
    }
    event.currentTarget.setPointerCapture(event.pointerId);
    pressRef.current = { x: event.clientX, y: event.clientY, dragged: false };
    pileRef.current.grab(index, pointIn(event));
  };

  const move = (event: PointerEvent<HTMLButtonElement>) => {
    const pressed = pressRef.current;
    if (!pressed || !event.currentTarget.hasPointerCapture(event.pointerId)) {
      return;
    }
    if (Math.hypot(event.clientX - pressed.x, event.clientY - pressed.y) > DRAG_DISTANCE) {
      pressed.dragged = true;
    }
    pileRef.current?.move(pointIn(event));
  };

  return (
    <section className="fallen-albums" aria-label={content.title}>
      <h2>{content.title}</h2>

      <div className={`fallen-albums__stage${isLoose ? " is-loose" : ""}`} ref={stageRef}>
        {content.albums.map((entry, index) => (
          <button
            aria-haspopup="dialog"
            aria-label={getLabel(entry)}
            className="fallen-album"
            key={entry.album.id}
            onClick={(event) => {
              // `detail` is 0 when it comes from the keyboard.
              if (event.detail === 0 || !pressRef.current?.dragged) {
                onSelect(entry.album.id, event.currentTarget.getBoundingClientRect());
              }
              pressRef.current = null;
            }}
            onLostPointerCapture={() => pileRef.current?.release()}
            onPointerDown={(event) => press(event, index)}
            onPointerMove={move}
            type="button"
          >
            <AlbumCover album={entry.album} artistName={entry.artist.name} />
          </button>
        ))}
      </div>

      <button className="fallen-albums__again" onClick={() => pileRef.current?.drop()} type="button">
        {content.dropLabel}
      </button>
    </section>
  );
}
