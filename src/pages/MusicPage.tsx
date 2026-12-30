import { MusicSection } from "../components/MusicSection";
import { useReveal } from "../hooks/useReveal";
import { useScrollTheme } from "../hooks/useScrollTheme";
import { useLanguage } from "../i18n";

export function MusicPage() {
  const { content, sections } = useLanguage();

  useScrollTheme();
  useReveal();

  return (
    <div className="subpage">
      <MusicSection content={content.music} latestRecordLabel={sections.latestRecordLabel} />
    </div>
  );
}
