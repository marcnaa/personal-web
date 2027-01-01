import { useEffect, useRef, useState } from "react";
import type { Clip } from "../posts";

/** Short recordings to compare. Starting one stops the others. */
export function ClipList({ clips }: { clips: Clip[] }) {
  return (
    <ol className="clip-list">
      {clips.map((clip) => (
        <ClipItem clip={clip} key={clip.src} />
      ))}
    </ol>
  );
}

function ClipItem({ clip }: { clip: Clip }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!isPlaying || !audio) {
      return;
    }
    let frame = 0;
    const update = () => {
      barRef.current?.style.setProperty("scale", `${audio.duration ? audio.currentTime / audio.duration : 0} 1`);
      frame = requestAnimationFrame(update);
    };
    update();
    return () => {
      cancelAnimationFrame(frame);
      barRef.current?.style.removeProperty("scale");
    };
  }, [isPlaying]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }
    if (!audio.paused) {
      audio.pause();
      return;
    }
    document.querySelectorAll("audio").forEach((other) => other.pause());
    audio.currentTime = 0;
    audio.play().catch(() => setIsPlaying(false));
  };

  return (
    <li>
      <button className="clip" type="button" aria-pressed={isPlaying} onClick={toggle}>
        <span className="clip__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d={isPlaying ? "M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" : "M8 4.8v14.4L19.5 12z"} />
          </svg>
        </span>
        <span className="clip__text">
          <strong>{clip.label}</strong>
          <small>{clip.note}</small>
        </span>
        <span className="clip__bar" aria-hidden="true">
          <span ref={barRef} />
        </span>
      </button>
      <audio
        ref={audioRef}
        src={clip.src}
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      />
    </li>
  );
}
