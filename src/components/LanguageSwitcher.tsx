import { Link } from "react-router-dom";
import { languageOptions, type Language } from "../data/siteContent";
import { rememberLanguage } from "../i18n";
import type { PostMeta } from "../posts";
import { getTranslatedPath, type PageId } from "../routes";

type LanguageSwitcherProps = {
  activeLanguage: Language;
  ariaLabel: string;
  page: PageId;
  post: PostMeta | null;
};

export function LanguageSwitcher({ activeLanguage, ariaLabel, page, post }: LanguageSwitcherProps) {
  return (
    <nav className="language-switcher" aria-label={ariaLabel}>
      {languageOptions.map((option) => (
        <Link
          aria-current={activeLanguage === option.code ? "true" : undefined}
          aria-label={option.name}
          className={activeLanguage === option.code ? "is-active" : ""}
          hrefLang={option.code}
          key={option.code}
          onClick={() => rememberLanguage(option.code)}
          state={{ keepScroll: true }}
          to={getTranslatedPath(option.code, page, post)}
        >
          {option.label}
        </Link>
      ))}
    </nav>
  );
}
