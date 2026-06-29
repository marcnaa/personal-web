import { TimelineSection } from "../components/TimelineSection";
import { useReveal } from "../hooks/useReveal";
import { useScrollTheme } from "../hooks/useScrollTheme";
import { useLanguage } from "../i18n";

export function StoryPage() {
  const { content } = useLanguage();

  useScrollTheme();
  useReveal();

  return (
    <div className="subpage">
      <TimelineSection content={content.timeline} full />
    </div>
  );
}
