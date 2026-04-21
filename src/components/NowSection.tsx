import type { SiteContent } from "../data/siteContent";

type NowSectionProps = {
  content: SiteContent["now"];
};

export function NowSection({ content }: NowSectionProps) {
  return (
    <section className="now-section" id="now" data-theme-zone="dark">
      <div className="section-inner now-grid">
        <div className="now-intro">
          <p className="section-kicker">{content.kicker}</p>
          <h2>{content.headline}</h2>
        </div>
        <div className="now-body" data-reveal>
          <p>{content.body}</p>
          <div className="focus-list">
            {content.focusAreas.map((area) => (
              <section className="focus-item" key={area.title}>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
