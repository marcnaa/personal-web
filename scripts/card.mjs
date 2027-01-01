// Draws the picture that LinkedIn and others show when a post is shared.
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { join } from "node:path";
import satori from "satori";
import sharp from "sharp";

const WIDTH = 1200;
const HEIGHT = 630;
const PHOTO = { width: 404, height: HEIGHT };

const resolve = createRequire(import.meta.url).resolve;
const font = async (name, family, weight) => ({
  name,
  weight,
  data: await readFile(resolve(`@fontsource/${family}/files/${family}-latin-${weight}-normal.woff`)),
});
const fonts = Promise.all([
  // Georgia, as on the site, is not free to bundle; this one has its proportions.
  font("Serif", "gelasio", 400),
  font("Sans", "inter", 400),
  font("Sans", "inter", 600),
]);

const box = (style, children) => ({ type: "div", props: { style: { display: "flex", ...style }, children } });

/** A JPEG or PNG in /public, cropped where the subject usually is, as a data URL. */
async function readPhoto(path) {
  const photo = await sharp(join("public", path))
    .rotate()
    .resize({ ...PHOTO, fit: "cover", position: sharp.strategy.attention })
    .jpeg({ quality: 90 })
    .toBuffer();
  return `data:image/jpeg;base64,${photo.toString("base64")}`;
}

export async function renderCard({ title, kicker, cover }) {
  const text = box(
    { flexDirection: "column", justifyContent: "space-between", flex: 1, padding: "64px 56px 60px 68px" },
    [
      box({ color: "#76736e", fontSize: 25, fontWeight: 600, textTransform: "uppercase" }, kicker ?? "Blog"),
      box(
        {
          fontFamily: "Serif",
          fontWeight: 400,
          fontSize: title.length > 70 ? 58 : 68,
          lineHeight: 1.14,
          letterSpacing: "-0.01em",
        },
        title,
      ),
      box({ justifyContent: "space-between", fontSize: 27 }, [
        box({ fontWeight: 600 }, "Marc Noguera"),
        box({ color: "#426f79" }, "marcnoguera.dev"),
      ]),
    ],
  );
  const photo = cover && { type: "img", props: { src: await readPhoto(cover), ...PHOTO } };
  const svg = await satori(
    box(
      { width: "100%", height: "100%", background: "#fbfaf7", color: "#171717", fontFamily: "Sans" },
      photo ? [text, photo] : text,
    ),
    { width: WIDTH, height: HEIGHT, fonts: await fonts },
  );
  return sharp(Buffer.from(svg)).png().toBuffer();
}
