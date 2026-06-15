import { GrassGameSection } from "../components/GrassGameSection";
import { useReveal } from "../hooks/useReveal";
import { useScrollTheme } from "../hooks/useScrollTheme";
import { useLanguage } from "../i18n";

export function PlayPage() {
  const { content } = useLanguage();

  useScrollTheme();
  useReveal();

  return (
    <div className="subpage">
      <GrassGameSection content={content.game} />
    </div>
  );
}
