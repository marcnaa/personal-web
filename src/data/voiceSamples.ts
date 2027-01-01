import type { Language } from "./siteContent";

/** A word and the seconds at which Jibo starts and ends it. */
export type TimedWord = [text: string, start: number, end: number];

/**
 * Said by Jibo's voice model. The recordings are not translated. The times are the lengths that the voice
 * engine gave to each phoneme, so a new recording needs new ones.
 */
export const voiceSamples: Array<{ language: Language; label: string; src: string; lines: TimedWord[][] }> = [
  {
    language: "es",
    label: "Español",
    src: "/voice/jibo-es.m4a",
    lines: [
      [
        ["¡Hola!", 0.02, 0.41],
        ["Soy", 0.67, 0.98],
        ["Jibo.", 0.98, 1.42],
      ],
      [
        ["¿Qué", 1.62, 1.73],
        ["tal", 1.73, 1.96],
        ["ha", 1.96, 2.08],
        ["ido", 2.08, 2.28],
        ["el", 2.28, 2.37],
        ["día?", 2.37, 2.69],
      ],
      [
        ["Si", 3.01, 3.18],
        ["quieres,", 3.18, 3.67],
        ["te", 3.85, 3.94],
        ["cuento", 3.94, 4.26],
        ["un", 4.26, 4.33],
        ["chiste,", 4.33, 4.74],
      ],
      [
        ["pongo", 5.07, 5.29],
        ["la", 5.29, 5.4],
        ["radio", 5.4, 5.78],
      ],
      [
        ["o", 5.78, 5.89],
        ["bailamos", 5.89, 6.49],
        ["un", 6.49, 6.56],
        ["rato.", 6.56, 6.93],
      ],
    ],
  },
  {
    language: "en",
    label: "English",
    src: "/voice/jibo-en.m4a",
    lines: [
      [
        ["Hi!", 0.02, 0.28],
        ["I’m", 0.53, 0.71],
        ["Jibo.", 0.71, 1.22],
      ],
      [
        ["How", 1.48, 1.73],
        ["was", 1.73, 1.87],
        ["your", 1.87, 1.98],
        ["day?", 1.98, 2.29],
      ],
      [
        ["I", 2.72, 2.79],
        ["can", 2.79, 2.94],
        ["tell", 2.94, 3.14],
        ["you", 3.14, 3.24],
        ["a", 3.24, 3.29],
        ["joke,", 3.29, 3.71],
      ],
      [
        ["put", 3.9, 4.06],
        ["the", 4.06, 4.11],
        ["radio", 4.11, 4.59],
        ["on,", 4.59, 4.77],
      ],
      [
        ["or", 5.01, 5.12],
        ["we", 5.12, 5.27],
        ["can", 5.27, 5.42],
        ["dance", 5.42, 5.78],
        ["for", 5.78, 5.92],
        ["a", 5.92, 5.94],
        ["while.", 5.94, 6.36],
      ],
    ],
  },
];
