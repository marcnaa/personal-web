import { Link } from "react-router-dom";
import { aboutContent } from "../data/aboutContent";
import type { SiteContent } from "../data/siteContent";
import { useLanguage } from "../i18n";
import { pageNames } from "../seo";
import { SocialLinks } from "./SocialLinks";

type ContactSectionProps = {
  content: SiteContent["contact"];
  socialAriaLabel: string;
};

export function ContactSection({ content, socialAriaLabel }: ContactSectionProps) {
  const { language, pathTo } = useLanguage();

  return (
    <section className="contact-section" id="contact" data-theme-zone="light">
      <div className="section-inner contact-grid">
        <div data-reveal>
          <p className="section-kicker">{content.kicker}</p>
          <h2>{content.headline}</h2>
        </div>
        <div className="contact-copy" data-reveal>
          <p>{content.body}</p>
          <SocialLinks ariaLabel={socialAriaLabel} />
          <Link className="arrow-link" to={pathTo("about")}>
            {aboutContent[language].linkLabel}
          </Link>
          <Link className="contact-privacy" to={pathTo("privacy")}>
            {pageNames[language].privacy}
          </Link>
        </div>
      </div>
    </section>
  );
}
