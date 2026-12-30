import type { CSSProperties } from "react";
import type { TimelineMoment } from "../data/siteContent";
import { Sketch } from "./Sketch";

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
        </div>
      </figure>
    );
  }

  if (moment.sketch) {
    return (
      <figure className="photo-slot photo-slot--sketch">
        <Sketch name={moment.sketch} />
      </figure>
    );
  }

  return null;
}
