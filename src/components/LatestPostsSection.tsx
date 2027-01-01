import { Link } from "react-router-dom";
import { blogContent } from "../data/blogContent";
import { useLanguage } from "../i18n";
import { listPosts } from "../posts";
import { PostList } from "./PostList";

export function LatestPostsSection() {
  const { language, pathTo } = useLanguage();
  const content = blogContent[language];

  return (
    <section className="latest-posts" id="blog" data-theme-zone="light">
      <div className="section-inner">
        <div className="section-heading" data-reveal>
          <p className="section-kicker">{content.kicker}</p>
          <h2>{content.latestHeadline}</h2>
        </div>
        <PostList language={language} posts={listPosts(language).slice(0, 3)} />
        <Link className="arrow-link" to={pathTo("blog")}>
          {content.seeAllLabel}
        </Link>
      </div>
    </section>
  );
}
