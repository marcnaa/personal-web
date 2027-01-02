import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import type { Language } from "./data/siteContent";
import { loadBody, posts } from "./posts";
import { getPagePath, getPostPath, languageBases, pageIds } from "./routes";
import { getCardPath, getFeedPath, renderFeed, renderLlms, renderPageHead, renderSitemap } from "./seo";

const languages = Object.keys(languageBases) as Language[];

const renderApp = (path: string) =>
  renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );

export async function renderPages() {
  await Promise.all(posts.map(loadBody));
  const pages = languages.flatMap((language) =>
    pageIds.map((page) => {
      const path = getPagePath(language, page);
      return { path, language, head: renderPageHead(language, page), html: renderApp(path) };
    }),
  );
  return [
    ...pages,
    ...posts.map((post) => {
      const path = getPostPath(post.language, post.slug);
      return { path, language: post.language, head: renderPageHead(post.language, "blog", post), html: renderApp(path) };
    }),
  ];
}

/** What the picture that LinkedIn shows for each post is made of. */
export const getCards = () =>
  posts.map((post) => ({ path: getCardPath(post), title: post.title, kicker: post.kicker, cover: post.cover }));

/** What the host answers, with a 404, to any other address. */
export function renderNotFound() {
  return { path: "/404", language: "en", head: renderPageHead("en", null), html: renderApp("/404") };
}

/** Files that are only for machines. */
export const getTextFiles = () => [
  { path: "/sitemap.xml", text: renderSitemap(pageIds, posts) },
  { path: "/llms.txt", text: renderLlms(pageIds) },
  ...languages.map((language) => ({ path: getFeedPath(language), text: renderFeed(language) })),
];
