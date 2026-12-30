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
        ["¡Hola!", 0.02, 0.36],
        ["Soy", 0.63, 0.98],
        ["Jibo.", 0.98, 1.39],
      ],
      [
        ["Mi", 1.76, 1.9],
        ["procesador", 1.9, 2.5],
        ["es", 2.5, 2.7],
        ["de", 2.7, 2.82],
        ["2014,", 2.82, 3.79],
      ],
      [
        ["así", 4.09, 4.33],
        ["que", 4.33, 4.45],
        ["Marc", 4.45, 4.73],
        ["me", 4.73, 4.84],
        ["hizo", 4.84, 5.05],
        ["una", 5.05, 5.23],
        ["voz", 5.23, 5.5],
        ["que", 5.5, 5.61],
        ["cabe", 5.61, 5.89],
        ["en", 5.89, 5.98],
        ["él:", 5.98, 6.19],
      ],
      [
        ["13,7", 6.53, 7.43],
        ["millones", 7.43, 7.86],
        ["de", 7.86, 7.95],
        ["parámetros", 7.95, 8.54],
        ["en", 8.54, 8.62],
        ["27", 8.62, 9.22],
        ["megas.", 9.22, 9.69],
      ],
      [
        ["La", 9.98, 10.14],
        ["genero", 10.14, 10.55],
        ["yo", 10.55, 10.72],
        ["mismo,", 10.72, 11.23],
        ["sin", 11.45, 11.65],
        ["internet.", 11.65, 12.2],
      ],
      [
        ["¿Qué", 12.56, 12.67],
        ["tal", 12.67, 12.86],
        ["sueno?", 12.86, 13.21],
      ],
    ],
  },
  {
    language: "en",
    label: "English",
    src: "/voice/jibo-en.m4a",
    lines: [
      [
        ["Hi!", 0.02, 0.33],
        ["I’m", 0.63, 0.83],
        ["Jibo.", 0.83, 1.28],
      ],
      [
        ["My", 1.58, 1.76],
        ["processor", 1.76, 2.55],
        ["is", 2.55, 2.67],
        ["from", 2.67, 2.86],
        ["2014,", 2.86, 3.71],
      ],
      [
        ["so", 3.98, 4.18],
        ["Marc", 4.18, 4.45],
        ["made", 4.45, 4.66],
        ["me", 4.66, 4.79],
        ["a", 4.79, 4.83],
        ["voice", 4.83, 5.16],
        ["that", 5.16, 5.29],
        ["fits", 5.29, 5.6],
        ["in", 5.6, 5.65],
        ["it:", 5.65, 5.86],
      ],
      [
        ["13.7", 6.09, 7.07],
        ["million", 7.07, 7.42],
        ["parameters", 7.42, 8.09],
        ["in", 8.09, 8.19],
        ["27", 8.19, 8.85],
        ["megabytes.", 8.85, 9.49],
      ],
      [
        ["I", 9.78, 9.9],
        ["make", 9.9, 10.15],
        ["every", 10.15, 10.44],
        ["word", 10.44, 10.71],
        ["myself,", 10.71, 11.31],
        ["with", 11.66, 11.81],
        ["no", 11.81, 12.05],
        ["internet.", 12.05, 12.52],
      ],
      [
        ["How", 12.98, 13.13],
        ["do", 13.13, 13.21],
        ["I", 13.21, 13.32],
        ["sound?", 13.32, 13.7],
      ],
    ],
  },
];
