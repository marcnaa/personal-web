import { Link } from "react-router-dom";
import type { SectionContent } from "../data/sectionContent";
import type { SiteContent } from "../data/siteContent";
import { useLanguage } from "../i18n";
import { Sketch } from "./Sketch";

type BeyondSectionProps = {
  content: SectionContent["beyond"];
  music: SiteContent["music"];
};

export function BeyondSection({ content, music }: BeyondSectionProps) {
  const { pathTo } = useLanguage();
  const covers = music.artists.flatMap((artist) => artist.albums).slice(0, 7);

  return (
    <section className="music-teaser" id="music" data-theme-zone="light">
      <div className="section-inner">
        <div className="section-heading" data-reveal>
          <p className="section-kicker">{content.kicker}</p>
          <h2>{content.headline}</h2>
        </div>

        <div className="music-teaser__inner" data-reveal>
          <div className="music-teaser__copy">
            <h3>{music.headline}</h3>
            <p>{music.body}</p>
            <Link className="arrow-link" to={pathTo("music")}>
              {music.seeAllLabel}
            </Link>
          </div>

          <Link className="music-teaser__covers" to={pathTo("music")} aria-label={music.seeAllLabel}>
            {covers.map((album) => (
              <span className="music-teaser__cover" key={album.id}>
                <img src={album.coverImage} alt="" decoding="async" loading="lazy" />
              </span>
            ))}
          </Link>
        </div>

        <div className="beyond-grid" data-reveal>
          <article className="beyond-card">
            <div className="beyond-card__visual">
              <img src="/timeline-jibo-nao.webp" alt="" loading="lazy" decoding="async" />
            </div>
            <h3>{content.jibo.title}</h3>
            <p>{content.jibo.text}</p>
            <Link className="arrow-link" to={pathTo("jibo")}>
              {content.jibo.cta}
            </Link>
          </article>
          <article className="beyond-card">
            <div className="beyond-card__visual">
              <Sketch name="desk" />
            </div>
            <h3>{content.uses.title}</h3>
            <p>{content.uses.text}</p>
            <Link className="arrow-link" to={pathTo("uses")}>
              {content.uses.cta}
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
