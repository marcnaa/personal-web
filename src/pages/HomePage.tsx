import { BeyondSection } from "../components/BeyondSection";
import { BuildingSection } from "../components/BuildingSection";
import { ContactSection } from "../components/ContactSection";
import { GrassGameSection } from "../components/GrassGameSection";
import { HeroSection } from "../components/HeroSection";
import { LatestPostsSection } from "../components/LatestPostsSection";
import { NowSection } from "../components/NowSection";
import { TimelineSection } from "../components/TimelineSection";
import { useInitialHashScroll } from "../hooks/useInitialHashScroll";
import { useReveal } from "../hooks/useReveal";
import { useScrollTheme } from "../hooks/useScrollTheme";
import { useLanguage } from "../i18n";

export function HomePage() {
  const { content, sections } = useLanguage();

  useScrollTheme();
  useReveal();
  useInitialHashScroll();

  return (
    <>
      <HeroSection
        building={sections.building}
        content={content.hero}
        metaItems={content.meta}
        socialAriaLabel={content.socialAriaLabel}
      />
      <BuildingSection content={sections.building} />
      <TimelineSection content={content.timeline} />
      <LatestPostsSection />
      <NowSection content={sections.now} />
      <BeyondSection content={sections.beyond} music={content.music} />
      <ContactSection content={content.contact} socialAriaLabel={content.socialAriaLabel} />
      <GrassGameSection content={content.game} />
    </>
  );
}
