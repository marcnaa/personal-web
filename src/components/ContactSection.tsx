import type { SiteContent } from "../data/siteContent";
import { SocialLinks } from "./SocialLinks";

type ContactSectionProps = {
  content: SiteContent["contact"];
  socialAriaLabel: string;
};

export function ContactSection({ content, socialAriaLabel }: ContactSectionProps) {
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
        </div>
      </div>
    </section>
  );
}
