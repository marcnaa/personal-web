import { Link } from "react-router-dom";
import type { TimelineMoment } from "../data/siteContent";
import { useLanguage } from "../i18n";
import { PencilCircle } from "./PencilMarks";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

type TimelineItemProps = {
  moment: TimelineMoment;
  number: number;
  isFirst: boolean;
  themeZone?: "light" | "dark";
};

export function TimelineItem({ moment, number, isFirst, themeZone }: TimelineItemProps) {
  const { pathTo } = useLanguage();
  const isOpenEnded = !moment.dateLabel;

  return (
    <article
      className={`timeline-item${isOpenEnded ? " timeline-item--open" : ""}`}
      data-reveal
      data-theme-zone={themeZone}
    >
      <div className="timeline-marker" aria-hidden="true">
        <span>{String(number).padStart(2, "0")}</span>
      </div>
      <div className="timeline-copy">
        {isOpenEnded ? null : (
          <p className="timeline-eyebrow">
            <span className="timeline-age">
              {moment.ageLabel ?? moment.dateLabel}
              {isFirst ? <PencilCircle className="timeline-circle" /> : null}
            </span>
            {moment.ageLabel ? <span className="timeline-date">{moment.dateLabel}</span> : null}
          </p>
        )}
        <h3>{moment.title}</h3>
        {moment.note ? <p>{moment.note}</p> : null}
        {moment.page ? (
          <Link className="timeline-link" to={pathTo(moment.page)}>
            <span>{moment.linkLabel}</span>
            <span className="timeline-link__arrow" aria-hidden="true" />
          </Link>
        ) : null}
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
