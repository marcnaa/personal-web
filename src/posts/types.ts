import type { Language } from "../data/siteContent";

export type PostMeta = {
  /** The folder it is in, and the end of its address. */
  slug: string;
  language: Language;
  title: string;
  description: string;
  /** Like 2027-01-31. */
  date: string;
  updated?: string;
  /** What it is about, above the title. */
  kicker?: string;
  /** A photo in /public, for the list and for the card that LinkedIn shows. */
  cover?: string;
  /** The part of a tall photo that the list shows, from 0% (the top) to 100%. */
  coverPosition?: string;
  /** The LinkedIn post about it, where people can comment. */
  linkedin?: string;
  /** Only shows up in development. */
  draft: boolean;
};

/** A short recording, to compare with the ones next to it. */
export type Clip = { src: string; label: string; note: string };

export const diagrams = ["jibo", "tools", "hotel"] as const;
/** Made in code: the parts of Jibo Harness, how it calls its tools, or its hotel mode. */
export type Diagram = (typeof diagrams)[number];

export type PostBlock = { html: string } | { voice: Language } | { clips: Clip[] } | { diagram: Diagram };
export type PostSection = { isDark: boolean; blocks: PostBlock[] };
