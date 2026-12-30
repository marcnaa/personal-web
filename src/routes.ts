import type { Language } from "./data/siteContent";

export const pageSlugs = {
  home: "",
  story: "story",
  jibo: "jibo",
  uses: "uses",
  music: "music",
} as const;

export type PageId = keyof typeof pageSlugs;

export const pageIds = Object.keys(pageSlugs) as PageId[];

/** English lives at the root; Spanish and Catalan under /es and /ca. */
export const languageBases: Record<Language, string> = { en: "", es: "/es", ca: "/ca" };

export function getPagePath(language: Language, page: PageId) {
  const slug = pageSlugs[page];
  return `${languageBases[language]}${slug ? `/${slug}` : ""}` || "/";
}

export function normalizePath(pathname: string) {
  return pathname.replace(/\/+$/, "") || "/";
}

/** Whether there is a page at this address. */
export function isKnownPath(pathname: string) {
  const { language, page } = parsePath(pathname);
  return normalizePath(pathname) === getPagePath(language, page);
}

export function parsePath(pathname: string): { language: Language; page: PageId } {
  const parts = normalizePath(pathname).split("/").filter(Boolean);
  const language: Language = parts[0] === "es" || parts[0] === "ca" ? parts[0] : "en";
  const slug = (language === "en" ? parts[0] : parts[1]) ?? "";
  return { language, page: pageIds.find((id) => pageSlugs[id] === slug) ?? "home" };
}
