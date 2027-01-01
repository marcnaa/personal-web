import { PostList } from "../components/PostList";
import { blogContent } from "../data/blogContent";
import { useReveal } from "../hooks/useReveal";
import { useScrollTheme } from "../hooks/useScrollTheme";
import { useLanguage } from "../i18n";
import { listPosts } from "../posts";

export function BlogPage() {
  const { language } = useLanguage();
  const content = blogContent[language];

  useScrollTheme();
  useReveal();

  return (
    <div className="subpage">
      <section className="jibo-section" data-theme-zone="light">
        <div className="section-inner">
          <div className="section-heading">
            <h1>{content.headline}</h1>
          </div>
          <PostList language={language} posts={listPosts(language)} />
        </div>
      </section>
    </div>
  );
}
