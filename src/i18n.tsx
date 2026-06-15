import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { siteContent, type Language, type SiteContent } from "./data/siteContent";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  content: SiteContent;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const documentTitles: Record<Language, string> = {
  en: "Marc Noguera — Software Engineer (React, Python, Swift)",
  es: "Marc Noguera — Ingeniero de software (React, Python, Swift)",
  ca: "Marc Noguera — Enginyer de software (React, Python, Swift)",
};

const ogLocales: Record<Language, string> = {
  en: "en_US",
  es: "es_ES",
  ca: "ca_ES",
};

function setMetaContent(selector: string, value: string) {
  const element = document.head.querySelector<HTMLMetaElement>(selector);
  if (element) {
    element.content = value;
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  const content = siteContent[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = documentTitles[language];

    const description = `${content.hero.ledePrefix}${content.hero.ledeMark}${content.hero.ledeSuffix}`;
    setMetaContent('meta[name="description"]', description);
    setMetaContent('meta[property="og:description"]', description);
    setMetaContent('meta[name="twitter:description"]', description);
    setMetaContent('meta[property="og:title"]', documentTitles[language]);
    setMetaContent('meta[name="twitter:title"]', documentTitles[language]);
    setMetaContent('meta[property="og:locale"]', ogLocales[language]);
  }, [language, content]);

  const value = useMemo<LanguageContextValue>(
    () => ({ language, setLanguage, content }),
    [language, content],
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
