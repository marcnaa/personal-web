import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import type { Language } from "./data/siteContent";
import { getPagePath, languageBases, pageIds } from "./routes";
import { renderPageHead, renderSitemap as renderSitemapFor } from "./seo";

const languages = Object.keys(languageBases) as Language[];

const renderApp = (path: string) =>
  renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );

export function renderPages() {
  return languages.flatMap((language) =>
    pageIds.map((page) => {
      const path = getPagePath(language, page);
      return { path, language, head: renderPageHead(language, page), html: renderApp(path) };
    }),
  );
}

/** What the host answers, with a 404, to any other address. */
export function renderNotFound() {
  return { path: "/404", language: "en", head: renderPageHead("en", null), html: renderApp("/404") };
}

export const renderSitemap = () => renderSitemapFor(pageIds);
