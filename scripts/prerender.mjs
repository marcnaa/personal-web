// Writes one static HTML file per page and language, plus the 404 page, the sitemap, the feeds and llms.txt. Runs after both Vite builds.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { renderCard } from "./card.mjs";
import { getCards, getTextFiles, renderNotFound, renderPages } from "../dist-ssr/entry-server.js";

const template = await readFile("dist/index.html", "utf8");
const headPattern = /<!--page-head-->[\s\S]*?<!--\/page-head-->/;

if (!headPattern.test(template) || !template.includes('<div id="root"></div>')) {
  throw new Error("index.html is missing the page-head markers or the empty root");
}

const pages = await renderPages();

const fill = ({ path, language, head, html }) =>
  template
    .replace('<html lang="en">', () => `<html lang="${language}">`)
    .replace(headPattern, () => head)
    .replace('<div id="root"></div>', () => `<div id="root" data-prerendered="${path}">${html}</div>`);

for (const page of pages) {
  const directory = join("dist", page.path);
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, "index.html"), fill(page));
}

await writeFile("dist/404.html", fill(renderNotFound()));
const cards = getCards();
await Promise.all(
  cards.map(async (card) => {
    const file = join("dist", card.path);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, await renderCard(card));
  }),
);

for (const { path, text } of getTextFiles()) {
  await writeFile(join("dist", path), text);
}
await rm("dist-ssr", { recursive: true });
console.log(`Prerendered ${pages.length} pages and ${cards.length} cards`);
