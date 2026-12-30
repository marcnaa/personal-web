import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { voiceSamples } from "../data/voiceSamples";

type VoiceSampleProps = {
  sample: (typeof voiceSamples)[number];
};

/** Seconds before its first word at which a line moves to the front. */
const LEAD = 0.25;

/** A recording whose words show up and light up while it plays. */
export function VoiceSample({ sample }: VoiceSampleProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [current, setCurrent] = useState(0);

  // The fill changes on every frame, so it goes straight to the elements instead of through React.
  useEffect(() => {
    const audio = audioRef.current;
    const track = trackRef.current;
    if (!isPlaying || !audio || !track) {
      return;
    }

    const words = sample.lines.flat();
    const elements = track.querySelectorAll<HTMLElement>(".lyrics__word");
    let frame = 0;

    const update = () => {
      const now = audio.currentTime;
      words.forEach(([, start, end], index) => {
        const said = Math.min(1, Math.max(0, (now - start) / (end - start)));
        elements[index].style.setProperty("--said", said.toFixed(3));
        elements[index].classList.toggle("is-said", said > 0);
      });
      setCurrent(Math.max(0, sample.lines.filter((line) => line[0][1] - LEAD <= now).length - 1));
      frame = requestAnimationFrame(update);
    };

    update();
    return () => cancelAnimationFrame(frame);
  }, [isPlaying, sample]);

  // Keeps the current line in the same place, whatever the lines take up.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }

    const place = () => {
      const first = track.children[0] as HTMLElement;
      const line = track.children[current] as HTMLElement;
      track.style.transform = `translateY(${first.offsetTop - line.offsetTop}px)`;
    };

    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [current]);

  const play = () => {
    document.querySelectorAll("audio").forEach((other) => {
      if (other !== audioRef.current) {
        other.pause();
      }
    });
    setIsPlaying(true);
  };

  return (
    <figure lang={sample.language}>
      <figcaption>{sample.label}</figcaption>
      <audio
        ref={audioRef}
        src={sample.src}
        aria-label={sample.label}
        controls
        preload="metadata"
        onPlay={play}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      />
      <div className={`lyrics${isPlaying ? " is-playing" : ""}`}>
        <div className="lyrics__track" ref={trackRef}>
          {sample.lines.map((line, index) => (
            <p
              className={`lyrics__line${index < current ? " is-past" : ""}`}
              key={line[0][1]}
              style={{ "--distance": Math.abs(index - current) } as CSSProperties}
            >
              {line.map(([text, start]) => (
                <span key={start}>
                  <span className="lyrics__word">{text}</span>{" "}
                </span>
              ))}
            </p>
          ))}
        </div>
      </div>
    </figure>
  );
}
