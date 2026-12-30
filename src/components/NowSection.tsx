import { listeningToAlbumId, type SectionContent } from "../data/sectionContent";
import { allAlbums } from "../data/siteContent";

type NowSectionProps = {
  content: SectionContent["now"];
};

export function NowSection({ content }: NowSectionProps) {
  const listening = allAlbums.find(({ album }) => album.id === listeningToAlbumId);

  return (
    <section className="now-section" id="now" data-theme-zone="dark">
      <div className="section-inner now-grid">
        <div className="now-intro" data-reveal>
          <p className="section-kicker">{content.kicker}</p>
          <h2>{content.headline}</h2>
          <p className="now-updated">{content.updated}</p>
        </div>
        <dl className="now-list" data-reveal>
          {content.items.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
          {listening ? (
            <div>
              <dt>{content.listeningLabel}</dt>
              <dd className="now-record">
                <img src={listening.album.coverImage} alt="" width="64" height="64" loading="lazy" />
                <span>
                  {listening.album.title}
                  <small>{listening.artist.name}</small>
                </span>
              </dd>
            </div>
          ) : null}
        </dl>
      </div>
    </section>
  );
}
