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

export default function App() {
  const [language, setLanguage] = useState<Language>("en");
  const content = siteContent[language];

  useInitialHashScroll();
  useScrollTheme();
  useReveal();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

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
