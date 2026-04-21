import type { CSSProperties } from "react";
import type { TimelineMoment } from "../data/siteContent";

type PhotoPlaceholderProps = {
  moment: TimelineMoment;
};

export function PhotoPlaceholder({ moment }: PhotoPlaceholderProps) {
  if (moment.image) {
    return (
      <figure className="photo-slot photo-slot--has-image" aria-label={`${moment.title} photo`}>
        <div className="photo-slot__surface">
          <img
            alt={moment.title}
            src={moment.image}
            loading="lazy"
            decoding="async"
            style={{ "--image-position": moment.imagePosition ?? "center" } as CSSProperties}
          />
          <span>{moment.caption}</span>
        </div>
      </figure>
    );
  }

  return (
    <figure className={`photo-slot photo-slot--${moment.visual}`} aria-label={`${moment.title} image slot`}>
      <div className="photo-slot__surface">
        <span>{moment.caption}</span>
      </div>
    </figure>
  );
}
