import type { TimelineMoment } from "../data/siteContent";
import { PencilCircle } from "./PencilMarks";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

type TimelineItemProps = {
  moment: TimelineMoment;
  index: number;
  themeZone?: "light" | "dark";
};

export function TimelineItem({ moment, index, themeZone }: TimelineItemProps) {
  return (
    <article className="timeline-item" data-reveal data-theme-zone={themeZone}>
      <div className="timeline-marker" aria-hidden="true">
        <span>{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="timeline-copy">
        <p className="timeline-eyebrow">
          <span className="timeline-age">
            {moment.ageLabel ?? moment.dateLabel}
            {index === 0 ? <PencilCircle className="timeline-circle" /> : null}
          </span>
          {moment.ageLabel ? <span className="timeline-date">{moment.dateLabel}</span> : null}
        </p>
        <h3>{moment.title}</h3>
        <p>{moment.note}</p>
        {moment.link ? (
          <a
            className="timeline-link"
            href={moment.link}
            target="_blank"
            rel="noreferrer noopener"
          >
            <span>{moment.linkLabel ?? moment.link}</span>
            <span className="timeline-link__arrow" aria-hidden="true" />
          </a>
        ) : null}
      </div>
      <PhotoPlaceholder moment={moment} />
    </article>
  );
}
