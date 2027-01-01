import { access, readFile } from "node:fs/promises";
import { join } from "node:path";
import { Marked } from "marked";
import sharp from "sharp";
import type { Plugin } from "vite";
import { diagrams, type Diagram, type PostBlock, type PostMeta, type PostSection } from "../src/posts/types";

const frontMatter = /^---\n([\s\S]*?)\n---\n/;
const required = ["title", "description", "date"];

function parseMeta(source: string, file: string) {
  const match = source.match(frontMatter);
  if (!match) {
    throw new Error(`${file}: the post has to start with its details between two "---" lines`);
  }
  const entries = match[1].split("\n").filter((line) => line.trim());
  const meta = Object.fromEntries(
    entries.map((line) => {
      const colon = line.indexOf(":");
      return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()];
    }),
  );
  const missing = required.filter((key) => !meta[key]);
  if (missing.length) {
    throw new Error(`${file}: missing ${missing.join(", ")}`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date)) {
    throw new Error(`${file}: the date has to look like 2027-01-31`);
  }
  return { ...meta, draft: meta.draft === "true" } as Omit<PostMeta, "slug" | "language">;
}

async function parseSections(source: string, root: string): Promise<PostSection[]> {
  const sizes = new Map<string, { width: number; height: number }>();
  for (const [, src] of source.matchAll(/!\[[^\]]*\]\((\/[^\s)]+)/g)) {
    const { width, height } = await sharp(join(root, "public", src)).metadata();
    sizes.set(src, { width, height });
  }

  const marked = new Marked({
    renderer: {
      image({ href, title, text }) {
        const size = sizes.get(href);
        const dimensions = size ? ` width="${size.width}" height="${size.height}"` : "";
        const caption = title ? `<figcaption class="handwritten">${title}</figcaption>` : "";
        // Without a caption it is a screenshot, which is shown whole.
        return `<figure class="jibo-photo${title ? "" : " jibo-photo--screen"}"><img src="${href}" alt="${text}"${dimensions} loading="lazy" decoding="async" />${caption}</figure>`;
      },
      paragraph({ tokens }) {
        const html = this.parser.parseInline(tokens);
        // Photos on a line of their own, side by side when there are several.
        return tokens.every(({ type, raw }) => type === "image" || !raw.trim())
          ? `<div class="post-photos">${html}</div>`
          : `<p>${html}</p>\n`;
      },
    },
  });

  const sections: PostSection[] = [{ isDark: false, blocks: [] }];
  let text: string[] = [];
  const flush = () => {
    const html = marked.parse(text.join("\n"), { async: false }).trim();
    if (html) {
      sections[sections.length - 1].blocks.push({ html });
    }
    text = [];
  };

  for (const line of source.replace(frontMatter, "").split("\n")) {
    const clip = line.match(/^::clip\s+(\/\S+)\s*\|\s*([^|]+?)\s*\|\s*(.+?)\s*$/);
    if (clip) {
      flush();
      const { blocks } = sections[sections.length - 1];
      const last = blocks.at(-1);
      const clips = last && "clips" in last ? last.clips : [];
      if (!clips.length) {
        blocks.push({ clips });
      }
      await access(join(root, "public", clip[1]));
      clips.push({ src: clip[1], label: clip[2], note: clip[3] });
      continue;
    }

    const command = line.match(/^::(dark|light|voice|diagram)\s*(\w*)\s*$/);
    if (!command) {
      text.push(line);
      continue;
    }
    flush();
    if (command[1] === "voice") {
      sections[sections.length - 1].blocks.push({ voice: command[2] } as PostBlock);
    } else if (command[1] === "diagram") {
      const diagram = command[2] as Diagram;
      if (!diagrams.includes(diagram)) {
        throw new Error(`There is no "${diagram}" diagram: use ${diagrams.join(", ")}`);
      }
      sections[sections.length - 1].blocks.push({ diagram });
    } else {
      sections.push({ isDark: command[1] === "dark", blocks: [] });
    }
  }
  flush();
  return sections.filter(({ blocks }) => blocks.length);
}

/**
 * Turns src/posts/<slug>/<language>.md into data while building, so that no Markdown parser reaches the
 * browser. "?meta" gives the details and "?body" the text, which is only downloaded to read the post.
 */
export function posts(): Plugin {
  let root = process.cwd();
  return {
    name: "posts",
    enforce: "pre",
    configResolved(config) {
      root = config.root;
    },
    async load(id) {
      const match = id.match(/^(.*\/posts\/.*\.md)\?(meta|body)$/);
      if (!match) {
        return null;
      }
      const [, file, part] = match;
      this.addWatchFile(file);
      const source = (await readFile(file, "utf8")).replaceAll("\r\n", "\n");
      const data = part === "meta" ? parseMeta(source, file) : await parseSections(source, root);
      return `export default ${JSON.stringify(data)}`;
    },
  };
}
