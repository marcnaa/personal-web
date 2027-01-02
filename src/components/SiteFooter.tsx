import { Link } from "react-router-dom";
import { useLanguage } from "../i18n";
import { pageIds } from "../routes";
import { pageNames } from "../seo";
import { CookieSettings } from "./CookieNotice";

/** Links between the pages, on every page but the home one. */
export function SiteFooter() {
  const { language, page, post, isUnknown, content, pathTo } = useLanguage();
  const others = pageIds.filter((id) => isUnknown || post || id !== page);

  return (
    <footer className="site-footer">
      <nav className="section-inner" aria-label={content.nav.ariaLabel}>
        {others.map((id) => (
          <Link key={id} to={pathTo(id)}>
            {pageNames[language][id]}
          </Link>
        ))}
        <CookieSettings />
      </nav>
    </footer>
  );
}
