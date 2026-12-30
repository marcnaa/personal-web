import { useScrollTheme } from "../hooks/useScrollTheme";
import { useLanguage } from "../i18n";
import { notFoundContent } from "../seo";

export function NotFoundPage() {
  const { language } = useLanguage();
  const content = notFoundContent[language];

  useScrollTheme();

  return (
    <section className="not-found section-inner" data-theme-zone="light">
      <h1>{content.title}</h1>
      <p>{content.body}</p>
    </section>
  );
}
