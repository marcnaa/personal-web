import { useState } from "react";
import type { SectionContent } from "../data/sectionContent";
import type { SiteContent } from "../data/siteContent";
import { BuddyMark } from "./BuddyLogo";
import { PencilArrow, PencilFrame, PencilUnderline } from "./PencilMarks";
import { ProfileMeta } from "./ProfileMeta";
import { SocialLinks } from "./SocialLinks";

type HeroSectionProps = {
  building: SectionContent["building"];
  content: SiteContent["hero"];
  metaItems: string[];
  socialAriaLabel: string;
};

export function HeroSection({ building, content, metaItems, socialAriaLabel }: HeroSectionProps) {
  const [isPortraitFlipped, setIsPortraitFlipped] = useState(false);

  return (
    <section className="hero-section" id="top">
      <div className="section-inner hero-grid">
        <div className="hero-copy" data-reveal>
          <p className="section-kicker">{content.kicker}</p>
          <h1>Marc Noguera</h1>
          <p className="hero-lede">
            {content.ledePrefix}
            <span className="marked-text">
              {content.ledeMark}
              <PencilUnderline />
            </span>
            {content.ledeSuffix}
          </p>
          <p className="hero-intro">{content.intro}</p>
          <ProfileMeta items={metaItems} />
          <div className="hero-actions" aria-label="Primary links">
            <a href="#building">{content.buildingAction}</a>
            <a href="#timeline">{content.storyAction}</a>
            <a href="#contact">{content.contactAction}</a>
          </div>
        </div>

        <div className="hero-portrait-wrap" data-reveal>
          <PencilArrow className="hero-arrow" />
          <figure className="hero-portrait">
            <button
              aria-label={content.flipAriaLabel}
              aria-pressed={isPortraitFlipped}
              className={`portrait-image${isPortraitFlipped ? " is-flipped" : ""}`}
              onClick={() => setIsPortraitFlipped((current) => !current)}
              type="button"
            >
              <span className="portrait-coin">
                <span className="portrait-face portrait-face--front">
                  <img
                    alt="Marc Noguera"
                    src="/marc-noguera.webp"
                    width="480"
                    height="480"
                    fetchPriority="high"
                  />
                </span>
                <span className="portrait-face portrait-face--back">
                  <img alt={content.aiAlt} src="/marc-noguera-ai.webp" width="480" height="480" loading="lazy" />
                </span>
              </span>
            </button>
            <PencilFrame className="portrait-frame" />
          </figure>
          <p className={`portrait-ai-note${isPortraitFlipped ? " is-visible" : ""}`} aria-live="polite">
            <span>{content.aiNoteTitle}</span>
            {content.aiNoteText}
          </p>
        </div>

        <div className="hero-social" data-reveal>
          <SocialLinks ariaLabel={socialAriaLabel} />
        </div>
      </div>

      <a className="hero-building" href="#building">
        <span className="section-inner">
          <span className="section-kicker">{building.kicker}</span>
          <strong>
            <BuddyMark />
            {building.title}
          </strong>
          <span className="hero-building__tagline">{building.tagline}</span>
          <span className="hero-building__arrow" aria-hidden="true" />
        </span>
      </a>
    </section>
  );
}
