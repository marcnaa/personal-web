import { privacyContent } from "../data/privacyContent";
import { useScrollTheme } from "../hooks/useScrollTheme";
import { useLanguage } from "../i18n";

export function PrivacyPage() {
  const { language } = useLanguage();
  const content = privacyContent[language];

  useScrollTheme();

  return (
    <div className="subpage">
      <section className="uses-section" data-theme-zone="light">
        <div className="section-inner privacy">
          <h1>{content.headline}</h1>
          <p>{content.updated}</p>
          {content.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              {section.text.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
      </section>
    </div>
  );
}
