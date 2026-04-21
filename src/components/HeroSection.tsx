import { useState } from "react";
import type { SiteContent } from "../data/siteContent";
import { PencilArrow, PencilFrame, PencilUnderline } from "./PencilMarks";
import { ProfileMeta } from "./ProfileMeta";
import { SocialLinks } from "./SocialLinks";

type HeroSectionProps = {
  content: SiteContent["hero"];
  metaItems: string[];
  socialAriaLabel: string;
};

export function HeroSection({ content, metaItems, socialAriaLabel }: HeroSectionProps) {
  const [isPortraitFlipped, setIsPortraitFlipped] = useState(false);

  return (
    <section className="hero-section">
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
          <ProfileMeta items={metaItems} />
          <div className="hero-actions" aria-label="Primary links">
            <a href="#timeline">{content.timelineAction}</a>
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
                    alt="Portrait of Marc Noguera, software engineer"
                    src="/profile-real.jpg"
                    width="480"
                    height="480"
                    fetchPriority="high"
                  />
                </span>
                <span className="portrait-face portrait-face--back">
                  <img alt={content.aiAlt} src="/profile-alternative.png" width="480" height="480" loading="lazy" />
                </span>
              </span>
            </button>
            <PencilFrame className="portrait-frame" />
          </figure>
          <p className={`portrait-note${isPortraitFlipped ? " is-hidden" : ""}`}>{content.portraitNote}</p>
          <p className={`portrait-ai-note${isPortraitFlipped ? " is-visible" : ""}`} aria-live="polite">
            <span>{content.aiNoteTitle}</span>
            {content.aiNoteText}
          </p>
        </div>

        <div className="hero-social" data-reveal>
          <SocialLinks ariaLabel={socialAriaLabel} />
        </div>
      </div>
    </section>
  );
}
