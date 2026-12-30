import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useLanguage } from "../i18n";
import { BackNav } from "./BackNav";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { SiteBrand } from "./SiteBrand";
import { SiteFooter } from "./SiteFooter";
import { SiteNav } from "./SiteNav";

export function Layout() {
  const { language, page, isUnknown, content } = useLanguage();
  const location = useLocation();
  const handledKey = useRef<string | null>(null);

  useEffect(() => {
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
      />
      {isHome ? (
        <>
          <SiteBrand />
          <SiteNav content={content.nav} />
        </>
      ) : (
        <BackNav label={content.nav.home} />
      )}
      <Outlet />
      {isHome ? null : <SiteFooter />}
    </main>
  );
}
