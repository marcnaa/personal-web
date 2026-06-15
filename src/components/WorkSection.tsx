import type { SiteContent } from "../data/siteContent";

type WorkSectionProps = {
  content: SiteContent["work"];
};

export function WorkSection({ content }: WorkSectionProps) {
  return (
    <section className="work-section" id="work" data-theme-zone="dark">
      <div className="section-inner">
        <div className="work-intro" data-reveal>
          <p className="section-kicker">{content.kicker}</p>
          <h2>{content.headline}</h2>
        </div>

        <div className="work-grid">
          {content.items.map((item) => (
            <article className="work-card" key={item.name} data-reveal>
              <div className="work-card__head">
                <p className="work-card__tag">{item.tag}</p>
                <h3>{item.name}</h3>
                <p className="work-card__role">{item.role}</p>
              </div>

              <p className="work-card__text">{item.text}</p>

              <ul className="work-card__stack" aria-label="Stack">
                {item.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>

              <a
                className="work-card__link"
                href={item.link}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${item.name} — ${item.linkLabel}`}
              >
                <span>{item.linkLabel}</span>
                <span className="work-card__arrow" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
