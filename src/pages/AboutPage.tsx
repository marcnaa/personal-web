import { Link } from "react-router-dom";
import { SocialLinks } from "../components/SocialLinks";
import { aboutContent } from "../data/aboutContent";
import { useReveal } from "../hooks/useReveal";
import { useScrollTheme } from "../hooks/useScrollTheme";
import { useLanguage } from "../i18n";
import { getPostPath } from "../routes";

/** Who Marc is and what he does, in one page: for whoever looks him up, and for search engines. */
export function AboutPage() {
  const { language, content: site, pathTo } = useLanguage();
  const content = aboutContent[language];

  useScrollTheme();
  useReveal();

  return (
    <div className="subpage">
      <section className="uses-section" data-theme-zone="light">
        <div className="section-inner">
          <div className="uses-intro">
            <div className="section-heading">
              <p className="section-kicker">{content.kicker}</p>
              <h1>{content.headline}</h1>
              <p className="section-lede">{content.lede}</p>
            </div>
            <img className="about-photo" src="/marc-noguera.webp" alt="Marc Noguera" width="480" height="480" />
          </div>

          <h2 className="uses-label">{content.workHeadline}</h2>
          <dl className="jibo-parts">
            {content.work.map(({ title, tech, text, page, post, href, cta }) => (
              <div key={title} data-reveal>
                <dt>
                  {title}
                  <span>{tech}</span>
                </dt>
                <dd>
                  {text}
                  {href ? (
                    <a className="arrow-link" href={href} target="_blank" rel="noreferrer noopener">
                      {cta}
                    </a>
                  ) : (
                    <Link className="arrow-link" to={post ? getPostPath(language, post) : pathTo(page!)}>
                      {cta}
                    </Link>
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <h2 className="uses-label">{content.toolsHeadline}</h2>
          <dl className="uses-tools" data-reveal>
            {content.tools.map((group) => (
              <div key={group.label}>
                <dt>{group.label}</dt>
                {group.items.map((item) => (
                  <dd key={item}>{item}</dd>
                ))}
              </div>
            ))}
          </dl>

          <h2 className="uses-label">{content.contactHeadline}</h2>
          <div className="about-contact" data-reveal>
            <p>{content.contact}</p>
            <SocialLinks ariaLabel={site.socialAriaLabel} />
          </div>
        </div>
      </section>
    </div>
  );
}
