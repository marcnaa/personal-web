import { useEffect, useState } from "react";
import { blogContent } from "../data/blogContent";
import type { PostMeta } from "../posts";
import { getPostPath } from "../routes";
import { SITE_URL } from "../seo";

export function PostShare({ post }: { post: PostMeta }) {
  const content = blogContent[post.language];
  const url = `${SITE_URL}${getPostPath(post.language, post.slug)}`;
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    const id = isCopied ? window.setTimeout(() => setIsCopied(false), 2200) : 0;
    return () => window.clearTimeout(id);
  }, [isCopied]);

  return (
    <div className="post-share section-inner">
      <a
        className="post-share__button"
        href={post.linkedin ?? `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noreferrer noopener"
      >
        {post.linkedin ? content.commentLabel : content.shareLabel}
      </a>
      <button
        className="post-share__button"
        type="button"
        onClick={() => navigator.clipboard.writeText(url).then(() => setIsCopied(true), () => {})}
      >
        <span aria-live="polite">{isCopied ? content.copiedLabel : content.copyLabel}</span>
      </button>
    </div>
  );
}
