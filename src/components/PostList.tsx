import { Link } from "react-router-dom";
import { blogContent } from "../data/blogContent";
import { languageOptions, type Language } from "../data/siteContent";
import { formatDate, type PostMeta } from "../posts";
import { getPostPath } from "../routes";

type PostListProps = {
  language: Language;
  posts: PostMeta[];
};

export function PostList({ language, posts }: PostListProps) {
  return (
    <ul className="post-list">
      {posts.map((post) => (
        <li key={post.slug} lang={post.language} data-reveal>
          <Link to={getPostPath(post.language, post.slug)}>
            <div>
              <p className="post-list__date">
                <time dateTime={post.date}>{formatDate(post.date, language)}</time>
                {post.language === language ? null : (
                  <span>{languageOptions.find(({ code }) => code === post.language)?.name}</span>
                )}
                {post.draft ? <span>{blogContent[language].draftLabel}</span> : null}
              </p>
              <h3>{post.title}</h3>
              <p>{post.description}</p>
            </div>
            {post.cover ? (
              <img
                src={post.cover}
                alt=""
                loading="lazy"
                decoding="async"
                style={post.coverPosition ? { objectPosition: `center ${post.coverPosition}` } : undefined}
              />
            ) : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}
