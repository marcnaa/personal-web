import type { Language } from "./data/siteContent";
import { findPost, getVersions, type PostMeta } from "./posts";

export const pageSlugs = {
  home: "",
  about: "about",
  story: "story",
  jibo: "jibo",
  uses: "uses",
  blog: "blog",
  music: "music",
  privacy: "privacy",
} as const;

export type PageId = keyof typeof pageSlugs;

export const pageIds = Object.keys(pageSlugs) as PageId[];

/** English lives at the root; Spanish and Catalan under /es and /ca. */
export const languageBases: Record<Language, string> = { en: "", es: "/es", ca: "/ca" };

export function getPagePath(language: Language, page: PageId) {
  const slug = pageSlugs[page];
  return `${languageBases[language]}${slug ? `/${slug}` : ""}` || "/";
}

export function getPostPath(language: Language, slug: string) {
  return `${getPagePath(language, "blog")}/${slug}`;
}

/** The same page, or the same post, in another language. A post that is not written in it leads to the list. */
export function getTranslatedPath(language: Language, page: PageId, post: PostMeta | null) {
  return post && getVersions(post.slug).some((version) => version.language === language)
    ? getPostPath(language, post.slug)
    : getPagePath(language, page);
}

export function normalizePath(pathname: string) {
  return pathname.replace(/\/+$/, "") || "/";
}

/** Whether there is a page at this address. */
export function isKnownPath(pathname: string) {
  const { language, page, post } = parsePath(pathname);
  return normalizePath(pathname) === (post ? getPostPath(language, post.slug) : getPagePath(language, page));
}

export function parsePath(pathname: string): { language: Language; page: PageId; post: PostMeta | null } {
  const parts = normalizePath(pathname).split("/").filter(Boolean);
  const language: Language = parts[0] === "es" || parts[0] === "ca" ? parts[0] : "en";
  const [slug = "", postSlug] = language === "en" ? parts : parts.slice(1);
  const page = pageIds.find((id) => pageSlugs[id] === slug) ?? "home";
  return { language, page, post: page === "blog" && postSlug ? findPost(language, postSlug) : null };
}
