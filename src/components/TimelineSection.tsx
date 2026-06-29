import { Link } from "react-router-dom";
import type { SiteContent } from "../data/siteContent";
import { TimelineItem } from "./TimelineItem";

type TimelineSectionProps = {
  content: SiteContent["timeline"];
  full?: boolean;
};

export function TimelineSection({ content, full = false }: TimelineSectionProps) {
  const cutoffIndex = content.moments.findIndex((moment) => moment.previewEnd);
  const isPreview = !full && cutoffIndex >= 0;
  const moments = isPreview ? content.moments.slice(0, cutoffIndex + 1) : content.moments;

  return (
    <section className="timeline-section" id="timeline">
      <div className="section-inner">
        <div className="section-heading" data-reveal>
          <p className="section-kicker">{content.kicker}</p>
          <h2>{content.headline}</h2>
        </div>

        <div className={`timeline-list-wrap${isPreview ? " is-preview" : ""}`}>
          <div className="timeline-list">
            {moments.map((moment, index) => (
              <TimelineItem moment={moment} index={index} key={`${moment.dateLabel}-${moment.title}`} />
            ))}
          </div>
          {isPreview ? <span className="timeline-veil" aria-hidden="true" /> : null}
        </div>

        {isPreview ? (
          <div className="timeline-seefull-wrap">
            <Link
              className="timeline-seefull"
              to="/story"
              onClick={() => {
                const list = document.getElementById("timeline");
                const top = list ? list.getBoundingClientRect().top + window.scrollY : 0;
                sessionStorage.setItem(
                  "restoreScroll",
                  JSON.stringify({ anchor: "timeline", rel: window.scrollY - top }),
                );
              }}
            >
              <span>{content.seeFullLabel}</span>
              <span className="timeline-seefull__arrow" aria-hidden="true" />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
