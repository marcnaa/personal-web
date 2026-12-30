import { Link } from "react-router-dom";
import type { SiteContent } from "../data/siteContent";
import { useLanguage } from "../i18n";
import { TimelineItem } from "./TimelineItem";

type TimelineSectionProps = {
  content: SiteContent["timeline"];
  full?: boolean;
};

export function TimelineSection({ content, full = false }: TimelineSectionProps) {
  const { pathTo } = useLanguage();
  const chapters = content.moments.map((moment, index) => ({ moment, number: index + 1 }));
  const visible = full ? chapters : chapters.filter(({ moment }) => moment.onHome);
  const Heading = full ? "h1" : "h2";

  return (
    <section className="timeline-section" id="timeline" data-theme-zone="light">
      <div className="section-inner">
        <div className="section-heading" data-reveal>
          <p className="section-kicker">{content.kicker}</p>
          <Heading>{content.headline}</Heading>
        </div>

        <div className="timeline-list">
          {visible.map(({ moment, number }, index) => (
            <TimelineItem
              moment={moment}
              number={number}
              isFirst={index === 0}
              themeZone={full && moment.startsDark ? "dark" : undefined}
              key={number}
            />
          ))}
        </div>

        {full ? null : (
          <div className="timeline-seefull-wrap">
            <Link className="timeline-seefull" to={pathTo("story")}>
              <span>{content.seeFullLabel}</span>
              <span className="timeline-seefull__arrow" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
