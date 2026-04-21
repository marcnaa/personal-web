import { useEffect, useState } from "react";
import { ContactSection } from "./components/ContactSection";
import { HeroSection } from "./components/HeroSection";
import { LanguageSwitcher } from "./components/LanguageSwitcher";
import { LifeCounterSection } from "./components/LifeCounterSection";
import { NowSection } from "./components/NowSection";
import { TimelineSection } from "./components/TimelineSection";
import { siteContent, type Language } from "./data/siteContent";
import { useInitialHashScroll } from "./hooks/useInitialHashScroll";
import { useReveal } from "./hooks/useReveal";
import { useScrollTheme } from "./hooks/useScrollTheme";

const documentTitles: Record<Language, string> = {
  en: "Marc Noguera — Software Engineer (React, Python, Swift)",
  es: "Marc Noguera — Ingeniero de software (React, Python, Swift)",
  ca: "Marc Noguera — Enginyer de software (React, Python, Swift)",
};

function setMetaContent(selector: string, value: string) {
  const element = document.head.querySelector<HTMLMetaElement>(selector);
  if (element) {
    element.content = value;
  }
}

export default function App() {
  const [language, setLanguage] = useState<Language>("en");
  const content = siteContent[language];

  useInitialHashScroll();
  useScrollTheme();
  useReveal();

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = documentTitles[language];

    const description = `${content.hero.ledePrefix}${content.hero.ledeMark}${content.hero.ledeSuffix}`;
    setMetaContent('meta[name="description"]', description);
    setMetaContent('meta[property="og:description"]', description);
    setMetaContent('meta[name="twitter:description"]', description);
    setMetaContent('meta[property="og:title"]', documentTitles[language]);
    setMetaContent('meta[name="twitter:title"]', documentTitles[language]);

    const ogLocale: Record<Language, string> = {
      en: "en_US",
      es: "es_ES",
      ca: "ca_ES",
    };
    setMetaContent('meta[property="og:locale"]', ogLocale[language]);
  }, [language, content]);

  return (
    <main className="site-shell">
      <LanguageSwitcher
        activeLanguage={language}
        ariaLabel={content.languageLabel}
        onLanguageChange={setLanguage}
      />
      <HeroSection content={content.hero} metaItems={content.meta} socialAriaLabel={content.socialAriaLabel} />
      <TimelineSection content={content.timeline} />
      <LifeCounterSection content={content.life} />
      <NowSection content={content.now} />
      <ContactSection content={content.contact} socialAriaLabel={content.socialAriaLabel} />
    </main>
  );
}
