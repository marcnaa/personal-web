import { ContactSection } from "../components/ContactSection";
import { GrassGameSection } from "../components/GrassGameSection";
import { HeroSection } from "../components/HeroSection";
import { MusicTeaser } from "../components/MusicTeaser";
import { NowSection } from "../components/NowSection";
import { TimelineSection } from "../components/TimelineSection";
import { WorkSection } from "../components/WorkSection";
import { useInitialHashScroll } from "../hooks/useInitialHashScroll";
import { useReveal } from "../hooks/useReveal";
import { useScrollTheme } from "../hooks/useScrollTheme";
import { useLanguage } from "../i18n";

export function HomePage() {
  const { content } = useLanguage();

  useScrollTheme();
  useReveal();
  useInitialHashScroll();

  return (
    <>
      <HeroSection
        content={content.hero}
        metaItems={content.meta}
        socialAriaLabel={content.socialAriaLabel}
      />
      <TimelineSection content={content.timeline} />
      <NowSection content={content.now} />
      <WorkSection content={content.work} />
      <MusicTeaser content={content.music} />
      <ContactSection content={content.contact} socialAriaLabel={content.socialAriaLabel} />
      <GrassGameSection content={content.game} href="/play" />
    </>
  );
}
