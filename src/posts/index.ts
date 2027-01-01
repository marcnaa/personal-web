/// <reference types="vite/client" />
import type { Language } from "../data/siteContent";
import type { PostMeta, PostSection } from "./types";

export type { Clip, PostMeta, PostSection } from "./types";

const metas = import.meta.glob<Omit<PostMeta, "slug" | "language">>("./*/*.md", {
  query: "?meta",
  import: "default",
  eager: true,
});
const bodies = import.meta.glob<PostSection[]>("./*/*.md", { query: "?body", import: "default" });

/** Newest first. */
export const posts: PostMeta[] = Object.entries(metas)
  .map(([file, meta]) => {
    const [, slug, language] = file.match(/^\.\/(.+)\/(\w+)\.md$/)!;
    return { ...meta, slug, language: language as Language };
  })
  .filter((post) => import.meta.env.DEV || !post.draft)
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

export const findPost = (language: Language, slug: string) =>
  posts.find((post) => post.slug === slug && post.language === language) ?? null;

/** The same post in every language it is written in. */
export const getVersions = (slug: string) => posts.filter((post) => post.slug === slug);

/** One entry per post: in this language if it is written in it, otherwise in the first one there is. */
export function listPosts(language: Language) {
  const slugs = [...new Set(posts.map(({ slug }) => slug))];
  return slugs.map((slug) => findPost(language, slug) ?? getVersions(slug)[0]);
}

const loaded = new Map<string, PostSection[]>();
const keyOf = ({ slug, language }: PostMeta) => `./${slug}/${language}.md`;

export const getLoadedBody = (post: PostMeta) => loaded.get(keyOf(post)) ?? null;

export async function loadBody(post: PostMeta) {
  const key = keyOf(post);
  const body = loaded.get(key) ?? (await bodies[key]());
  loaded.set(key, body);
  return body;
}

/** "2027-01-31" as people write it. */
export function formatDate(date: string, language: Language) {
  return new Intl.DateTimeFormat(language, { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
}
