import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useLanguage } from "../i18n";
import { BackNav } from "./BackNav";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { SiteBrand } from "./SiteBrand";
import { SiteNav } from "./SiteNav";

export function Layout() {
  const { language, setLanguage, content } = useLanguage();
  const location = useLocation();
  const isHome = location.pathname === "/";
  const handledKey = useRef<string | null>(null);

  useEffect(() => {
    // Guard contra la doble ejecución de efectos de StrictMode en dev.
    if (handledKey.current === location.key) {
      return;
    }
    handledKey.current = location.key;

    const saved = sessionStorage.getItem("restoreScroll");
    if (saved !== null) {
      sessionStorage.removeItem("restoreScroll");
      try {
        const { anchor, rel } = JSON.parse(saved) as { anchor: string; rel: number };
        const el = document.getElementById(anchor);
        const top = el ? el.getBoundingClientRect().top + window.scrollY : 0;
        window.scrollTo(0, Math.max(0, top + rel));
      } catch {
        window.scrollTo(0, 0);
      }
      return;
    }

    if (!location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location.key, location.hash]);

  return (
    <main className="site-shell">
      <LanguageSwitcher
        activeLanguage={language}
        ariaLabel={content.languageLabel}
        onLanguageChange={setLanguage}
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
    </main>
  );
}
