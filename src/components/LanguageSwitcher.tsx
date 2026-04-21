import { languageOptions, type Language } from "../data/siteContent";

type LanguageSwitcherProps = {
  activeLanguage: Language;
  ariaLabel: string;
  onLanguageChange: (language: Language) => void;
};

export function LanguageSwitcher({ activeLanguage, ariaLabel, onLanguageChange }: LanguageSwitcherProps) {
  return (
    <nav className="language-switcher" aria-label={ariaLabel}>
      {languageOptions.map((option) => (
        <button
          aria-label={option.name}
          aria-pressed={activeLanguage === option.code}
          className={activeLanguage === option.code ? "is-active" : ""}
          key={option.code}
          onClick={() => onLanguageChange(option.code)}
          type="button"
        >
          {option.label}
        </button>
      ))}
    </nav>
  );
}
