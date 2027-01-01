import { useEffect, useState } from "react";
import { ClipList } from "../components/ClipList";
import { HotelMode } from "../components/HotelMode";
import { JiboMap } from "../components/JiboMap";
import { PostShare } from "../components/PostShare";
import { ToolsMap } from "../components/ToolsMap";
import { VoiceSample } from "../components/VoiceSample";
import { sectionContent } from "../data/sectionContent";
import { voiceSamples } from "../data/voiceSamples";
import { useReveal } from "../hooks/useReveal";
import { useScrollTheme } from "../hooks/useScrollTheme";
import { useLanguage } from "../i18n";
import { formatDate, getLoadedBody, loadBody, type PostMeta, type PostSection } from "../posts";
import { NotFoundPage } from "./NotFoundPage";

export function PostPage() {
  const { post } = useLanguage();
  const [body, setBody] = useState<{ post: PostMeta; sections: PostSection[] } | null>(null);
  const sections = post && (getLoadedBody(post) ?? (body?.post === post ? body.sections : null));

  useEffect(() => {
    let isGone = false;
    if (post && !getLoadedBody(post)) {
      loadBody(post).then(
        (loaded) => {
          if (!isGone) {
            setBody({ post, sections: loaded });
          }
        },
        // A new version of the site no longer has the old files: the page itself is still there.
        () => window.location.reload(),
      );
    }
    return () => {
      isGone = true;
    };
  }, [post]);

  if (!post) {
    return <NotFoundPage />;
  }
  return <Post key={`${post.language}/${post.slug}/${sections ? "full" : "head"}`} post={post} sections={sections} />;
}

function Post({ post, sections }: { post: PostMeta; sections: PostSection[] | null }) {
  useScrollTheme();
  useReveal();

  return (
    <article className="subpage post">
      <header className="post-header" data-theme-zone="light">
        <div className="section-inner">
          {post.kicker ? <p className="section-kicker">{post.kicker}</p> : null}
          <h1>{post.title}</h1>
          <p className="section-lede">{post.description}</p>
          <p className="post-date">
            Marc Noguera · <time dateTime={post.date}>{formatDate(post.date, post.language)}</time>
          </p>
        </div>
      </header>

      {sections?.map((section, index) => (
        <section className="post-section" data-theme-zone={section.isDark ? "dark" : "light"} key={index}>
          <div className="section-inner">
            {section.blocks.map((block, position) => {
              if ("html" in block) {
                // Written in this repository and turned into HTML while building.
                return <div className="post-text" dangerouslySetInnerHTML={{ __html: block.html }} key={position} />;
              }
              if ("clips" in block) {
                return <ClipList clips={block.clips} key={position} />;
              }
              if ("diagram" in block) {
                return (
                  <div className="post-diagram" key={position}>
                    {block.diagram === "jibo" ? (
                      <JiboMap content={sectionContent[post.language].jibo.how} />
                    ) : block.diagram === "tools" ? (
                      <ToolsMap language={post.language} />
                    ) : (
                      <HotelMode language={post.language} />
                    )}
                  </div>
                );
              }
              const sample = voiceSamples.find(({ language }) => language === block.voice);
              return sample ? (
                <div className="jibo-samples" key={position}>
                  <VoiceSample sample={sample} />
                </div>
              ) : null;
            })}
          </div>
        </section>
      ))}

      {sections ? <PostShare post={post} /> : null}
    </article>
  );
}
