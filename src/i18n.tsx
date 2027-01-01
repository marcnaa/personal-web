import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { sectionContent, type SectionContent } from "./data/sectionContent";
import { siteContent, type Language, type SiteContent } from "./data/siteContent";
import type { PostMeta } from "./posts";
import { getPagePath, isKnownPath, parsePath, type PageId } from "./routes";
import { applyPageHead } from "./seo";

type LanguageContextValue = {
  language: Language;
  page: PageId;
  /** The post being read, if any; `page` is then the blog. */
  post: PostMeta | null;
  /** There is no page at this address; `page` is then the home one. */
  isUnknown: boolean;
  content: SiteContent;
  sections: SectionContent;
  /** Path to a page in the current language. */
  pathTo: (page: PageId) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

/** Read by the inline script in index.html, which sends returning visitors to their language. */
export function rememberLanguage(language: Language) {
  try {
    localStorage.setItem("language", language);
  } catch {
    // Private mode: the URL still carries the language.
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const { language, page, post } = parsePath(pathname);
  const isUnknown = !isKnownPath(pathname);

  useEffect(() => applyPageHead(language, isUnknown ? null : page, post), [language, page, post, isUnknown]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      page,
      post,
      isUnknown,
      content: siteContent[language],
      sections: sectionContent[language],
      pathTo: (target) => getPagePath(language, target),
    }),
    [language, page, post, isUnknown],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
