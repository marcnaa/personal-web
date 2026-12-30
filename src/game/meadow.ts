// The grass at the end of the page. It sways, and bends away from the pointer and from the goat.

type Blade = { x: number; depth: number; height: number; width: number; lean: number; phase: number; bend: number; tone: number };
type Flower = { blade: Blade; kind: "daisy" | "poppy" };

export type Meadow = { back: Blade[]; front: Blade[]; flowers: Flower[] };

/** Something that pushes the grass aside, in pixels. */
export type Push = { x: number; y: number; radius: number };

export const TONES = 4;

export function seeded(seed: number) {
  let state = seed | 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** `floor` is how many pixels there are from the ground line to the bottom. */
export function createMeadow(width: number, floor: number): Meadow {
  const random = seeded(29);
  const blades = (count: number, from: number, to: number, height: number) =>
    Array.from({ length: count }, (_, i): Blade => {
      const depth = from + (to - from) * ((i % 6) / 5 + random() * 0.12);
      const near = Math.max(0, depth / floor);
      return {
        x: ((i + random()) / count) * (width + 40) - 20,
        depth,
        height: height * (0.55 + random() * 0.75) * (1 + near * 0.9),
        width: 1.8 + random() * 1.8 + near * 2.8,
        lean: (random() - 0.5) * 16,
        phase: random() * 2,
        bend: 0,
        tone: Math.floor(random() * TONES),
      };
    }).sort((a, b) => a.depth - b.depth);

  const front = blades(Math.round(width / 1.35), floor * 0.04, floor * 1.12, 38);
  const flowers = front
    .filter((_, i) => i % 67 === 17)
    .map((blade): Flower => ({ blade, kind: random() < 0.68 ? "daisy" : "poppy" }));
  return { back: blades(Math.round(width / 1.7), -1, floor * 0.05, 20), front, flowers };
}

function getTip(blade: Blade, ground: number, time: number) {
  const wind = Math.sin(time * 1.1 + blade.x * 0.008) * 0.6 + Math.sin(time * 2.3 + blade.x * 0.021 + blade.phase) * 0.4;
  const side = blade.lean + wind * blade.height * 0.16 + blade.bend * blade.height;
  const drop = Math.min(0.75, Math.abs(blade.bend) * 0.6);
  return { x: blade.x + side, y: ground + blade.depth - blade.height * (1 - drop), root: ground + blade.depth };
}

export function bendMeadow({ back, front }: Meadow, pushes: Push[], ground: number, dt: number) {
  const ease = Math.min(1, dt * 9);
  for (const blades of [back, front]) {
    for (const blade of blades) {
      let wanted = 0;
      for (const { x, y, radius } of pushes) {
        const dx = blade.x - x;
        const dy = (ground + blade.depth - blade.height * 0.5 - y) * 0.8;
        const distance = Math.hypot(dx, dy);
        if (distance < radius) {
          wanted += (dx < 0 ? -1 : 1) * (1 - distance / radius) * 1.25;
        }
      }
      blade.bend += (wanted - blade.bend) * ease;
    }
  }
}

export function drawBlades(ctx: CanvasRenderingContext2D, blades: Blade[], ground: number, time: number, tones: string[]) {
  tones.forEach((color, tone) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (const blade of blades) {
      if (blade.tone !== tone) {
        continue;
      }
      const { x, y, root } = getTip(blade, ground, time);
      const middle = (root + y) / 2;
      const half = blade.width / 2;
      const bow = blade.x + (x - blade.x) * 0.28;
      ctx.moveTo(blade.x - half, root);
      ctx.quadraticCurveTo(bow - half, middle, x, y);
      ctx.quadraticCurveTo(bow + half, middle, blade.x + half, root);
    }
    ctx.fill();
  });
}

export function drawFlowers(ctx: CanvasRenderingContext2D, flowers: Flower[], ground: number, time: number) {
  for (const { blade, kind } of flowers) {
    const { x, y } = getTip(blade, ground, time);
    drawFlower(ctx, x, y, 3.4 + blade.width * 0.8, kind);
  }
}

export function drawFlower(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, kind: Flower["kind"]) {
  const petals = kind === "daisy" ? 8 : 4;
  ctx.fillStyle = kind === "daisy" ? "#ffffff" : "#ef6b5b";
  ctx.beginPath();
  for (let i = 0; i < petals; i++) {
    const angle = (i / petals) * Math.PI * 2 + 0.3;
    const px = x + Math.cos(angle) * radius * 0.66;
    const py = y + Math.sin(angle) * radius * 0.66;
    const size = radius * (kind === "daisy" ? 0.36 : 0.56);
    ctx.moveTo(px + size, py);
    ctx.arc(px, py, size, 0, Math.PI * 2);
  }
  ctx.fill();
  ctx.fillStyle = kind === "daisy" ? "#f7c846" : "#6b2a2a";
  ctx.beginPath();
  ctx.arc(x, y, radius * 0.38, 0, Math.PI * 2);
  ctx.fill();
}
