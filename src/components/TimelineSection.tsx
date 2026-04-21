import type { SiteContent } from "../data/siteContent";
import { TimelineItem } from "./TimelineItem";

type TimelineSectionProps = {
  content: SiteContent["timeline"];
};

export function TimelineSection({ content }: TimelineSectionProps) {
  return (
    <section className="timeline-section" id="timeline">
      <div className="section-inner">
        <div className="section-heading" data-reveal>
          <p className="section-kicker">{content.kicker}</p>
          <h2>{content.headline}</h2>
        </div>

        <div className="timeline-list">
          {content.moments.map((moment, index) => (
            <TimelineItem
              moment={moment}
              index={index}
              key={`${moment.dateLabel}-${moment.title}`}
              themeZone={index === content.moments.length - 1 ? "dark" : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
