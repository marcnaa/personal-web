import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useLanguage } from "../i18n";
import { BackNav } from "./BackNav";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { SiteNav } from "./SiteNav";

export function Layout() {
  const { language, setLanguage, content } = useLanguage();
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  return (
    <main className="site-shell">
      <LanguageSwitcher
        activeLanguage={language}
        ariaLabel={content.languageLabel}
        onLanguageChange={setLanguage}
      />
      {isHome ? <SiteNav content={content.nav} /> : <BackNav label={content.nav.home} />}
      <Outlet />
    </main>
  );
}
