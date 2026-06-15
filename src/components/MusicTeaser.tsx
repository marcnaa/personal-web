import { Link } from "react-router-dom";
import type { SiteContent } from "../data/siteContent";

type MusicTeaserProps = {
  content: SiteContent["music"];
};

export function MusicTeaser({ content }: MusicTeaserProps) {
  const covers = content.artists.flatMap((artist) => artist.albums).slice(0, 7);

  return (
    <section className="music-teaser" id="music" data-theme-zone="light">
      <div className="section-inner music-teaser__inner" data-reveal>
        <div className="music-teaser__copy">
          <p className="section-kicker">{content.kicker}</p>
          <h2>{content.headline}</h2>
          <p>{content.body}</p>
          <Link className="music-teaser__cta" to="/music">
            <span>{content.seeAllLabel}</span>
            <span className="music-teaser__arrow" aria-hidden="true" />
          </Link>
        </div>

        <Link className="music-teaser__covers" to="/music" aria-label={content.seeAllLabel}>
          {covers.map((album) => (
            <span className="music-teaser__cover" key={album.id}>
              <img src={album.coverImage} alt="" decoding="async" loading="lazy" />
            </span>
          ))}
        </Link>
      </div>
    </section>
  );
}
