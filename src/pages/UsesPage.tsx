import { Sketch } from "../components/Sketch";
import { useReveal } from "../hooks/useReveal";
import { useScrollTheme } from "../hooks/useScrollTheme";
import { useLanguage } from "../i18n";

export function UsesPage() {
  const { sections } = useLanguage();
  const content = sections.uses;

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
              <p className="section-lede">{content.body}</p>
            </div>
            <Sketch name="desk" />
          </div>

          <h2 className="uses-label">{content.hardwareLabel}</h2>
          <ul className="uses-hardware">
            {content.hardware.map((item) => (
              <li key={item.name} data-reveal>
                <h3>
                  {item.name}
                  {item.spec ? <small>{item.spec}</small> : null}
                </h3>
                <p>{item.use}</p>
              </li>
            ))}
          </ul>

          <h2 className="uses-label">{content.toolsLabel}</h2>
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
        </div>
      </section>
    </div>
  );
}
