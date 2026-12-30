import { links, type SectionContent } from "../data/sectionContent";
import { BuddyDemo } from "./BuddyDemo";
import { BuddyLogo } from "./BuddyLogo";

type BuildingSectionProps = {
  content: SectionContent["building"];
};

export function BuildingSection({ content }: BuildingSectionProps) {
  return (
    <section className="building-section" id="building" data-theme-zone="buddy">
      <div className="section-inner">
        <div className="building-intro" data-reveal>
          <div>
            <p className="section-kicker">
              {content.kicker} · {content.title}
            </p>
            <h2>
              <BuddyLogo title={content.title} />
            </h2>
            <p className="building-intro__tagline">{content.tagline}</p>
          </div>
          <div className="building-intro__body">
            {content.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <a className="arrow-link" href={links.buddy} target="_blank" rel="noreferrer noopener">
              computerbuddy.ai
            </a>
          </div>
        </div>

        <div data-reveal>
          <BuddyDemo content={content} />
        </div>

        <div className="building-areas" data-reveal>
          {content.areas.map((area) => (
            <section key={area.title}>
              <h3>{area.title}</h3>
              <p>{area.text}</p>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
