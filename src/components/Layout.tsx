import { useLayoutEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useLanguage } from "../i18n";
import { pageNames } from "../seo";
import { BackNav } from "./BackNav";
import { CookieNotice } from "./CookieNotice";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { SiteBrand } from "./SiteBrand";
import { SiteFooter } from "./SiteFooter";
import { SiteNav } from "./SiteNav";

export function Layout() {
  const { language, page, post, isUnknown, content } = useLanguage();
  const location = useLocation();
  const handledKey = useRef<string | null>(null);

  // Before the new page is painted, and before it looks at what is on screen to reveal it.
  useLayoutEffect(() => {
    // Guard contra la doble ejecución de efectos de StrictMode en dev.
    if (handledKey.current === location.key) {
      return;
    }
    handledKey.current = location.key;

    // Switching language stays on the same page, so keep the reading position.
    const keepScroll = (location.state as { keepScroll?: boolean } | null)?.keepScroll;
    if (!location.hash && !keepScroll) {
      window.scrollTo(0, 0);
    }
  }, [location.key, location.hash, location.state]);

  const isHome = page === "home" && !isUnknown;

  return (
    <main className="site-shell">
      <LanguageSwitcher
        activeLanguage={language}
        ariaLabel={content.languageLabel}
        page={page}
        post={post}
      />
      {isHome ? (
        <>
          <SiteBrand />
          <SiteNav content={content.nav} />
        </>
      ) : (
        <BackNav label={post ? pageNames[language].blog : content.nav.home} page={post ? "blog" : "home"} />
      )}
      <Outlet />
      {isHome ? null : <SiteFooter />}
      <CookieNotice />
    </main>
  );
}
