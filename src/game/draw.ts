import { drawBlades, drawFlower, drawFlowers, seeded, type Meadow } from "./meadow";
import { GOAT, UNITS_PER_METRE, WIDTH, type Island, type World } from "./world";

type Color = [number, number, number];

export type View = {
  width: number;
  height: number;
  /** Pixels per unit. */
  scale: number;
  /** Pixels from the left of the canvas to the left of the world. */
  left: number;
};

export type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  size: number;
  color: string;
  fall: number;
  text?: string;
};

export type Scene = {
  world: World;
  view: View;
  meadow: Meadow;
  particles: Particle[];
  goat: CanvasImageSource | null;
  /** Seconds, for whatever moves on its own. Stands still with reduced motion. */
  time: number;
  isIdle: boolean;
  /** How far the goat is off the grass while it waits. */
  hop: number;
  /** 1 while it waits in the meadow, closer to the viewer; 0 in the game. */
  near: number;
  best: { height: number; label: string };
};

const hex = (value: string): Color => [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16)) as Color;
const mixColor = (a: Color, b: Color, amount: number): Color =>
  a.map((channel, i) => Math.round(channel + (b[i] - channel) * amount)) as Color;
const css = (color: Color, alpha = 1) => `rgba(${color.join(",")},${alpha})`;
const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/** The sky by height in metres: midday at the bottom, night at the top. */
const skies = [
  { at: 0, top: hex("#5fb4ec"), low: hex("#d3effb") },
  { at: 110, top: hex("#5aa2e6"), low: hex("#ffe3bd") },
  { at: 220, top: hex("#6a78c9"), low: hex("#ffa98c") },
  { at: 340, top: hex("#2c3470"), low: hex("#a0649b") },
  { at: 480, top: hex("#0e1536"), low: hex("#30407c") },
  { at: 900, top: hex("#070a1c"), low: hex("#17214b") },
];

/** From this height, in metres, the page around the game turns dark too. */
export const NIGHT_FROM = 290;
const NIGHT_TINT = hex("#1c2658");

function getSky(metres: number) {
  const next = skies.findIndex(({ at }) => at > metres);
  if (next <= 0) {
    return next === 0 ? skies[0] : skies[skies.length - 1];
  }
  const from = skies[next - 1];
  const to = skies[next];
  const amount = (metres - from.at) / (to.at - from.at);
  return { top: mixColor(from.top, to.top, amount), low: mixColor(from.low, to.low, amount) };
}

const stars = (() => {
  const random = seeded(7);
  return Array.from({ length: 130 }, () => ({ x: random(), y: random(), size: 0.5 + random() * 1.3, phase: random() * 6 }));
})();

const clouds = (() => {
  const random = seeded(12);
  return Array.from({ length: 16 }, (_, i) => ({
    x: random(),
    y: i / 16 + random() * 0.04,
    size: 46 + random() * 62,
    near: i % 3 === 0 ? 0.42 : 0.2 + random() * 0.1,
    shape: Math.floor(random() * 3),
    speed: 3 + random() * 5,
  }));
})();

const puffs: [number, number, number][][] = [
  [[-0.62, 0, 0.3], [-0.25, -0.18, 0.42], [0.2, -0.1, 0.36], [0.6, 0.02, 0.27]],
  [[-0.5, 0.02, 0.28], [-0.1, -0.12, 0.36], [0.28, -0.24, 0.4], [0.68, 0, 0.3]],
  [[-0.72, 0.04, 0.22], [-0.36, -0.08, 0.32], [0.06, -0.2, 0.4], [0.46, -0.04, 0.3], [0.78, 0.06, 0.18]],
];

function traceCloud(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, shape: number) {
  const floor = y + size * 0.24;
  ctx.beginPath();
  ctx.save();
  ctx.rect(x - size * 1.2, y - size, size * 2.4, floor - y + size);
  ctx.clip();
  ctx.beginPath();
  for (const [dx, dy, radius] of puffs[shape]) {
    ctx.moveTo(x + (dx + radius) * size, y + dy * size);
    ctx.arc(x + dx * size, y + dy * size, radius * size, 0, Math.PI * 2);
  }
  ctx.fill();
  ctx.restore();
}

function drawSky(ctx: CanvasRenderingContext2D, { view, time }: Scene, metres: number, night: number) {
  const { width, height } = view;
  const { top, low } = getSky(metres);
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, css(top));
  sky.addColorStop(1, css(low));
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  if (night > 0) {
    ctx.fillStyle = "#ffffff";
    for (const star of stars) {
      ctx.globalAlpha = night * (0.45 + 0.4 * Math.sin(time * 1.6 + star.phase));
      const y = (star.y * height + metres * 0.35) % height;
      ctx.fillRect(star.x * width, y, star.size, star.size);
    }
    ctx.globalAlpha = 1;
  }

  // The sun goes down as the goat goes up, and the moon comes in from the top.
  const radius = Math.min(54, width * 0.09);
  const sunY = height * (0.4 + metres / 430);
  if (sunY < height + radius * 5) {
    const x = width * 0.8;
    const warm = mixColor(hex("#fff3c4"), hex("#ff8a5c"), clamp01(metres / 240));
    const glow = ctx.createRadialGradient(x, sunY, radius * 0.6, x, sunY, radius * 5);
    glow.addColorStop(0, css(warm, 0.62));
    glow.addColorStop(0.35, css(warm, 0.2));
    glow.addColorStop(1, css(warm, 0));
    ctx.fillStyle = glow;
    ctx.fillRect(x - radius * 5, sunY - radius * 5, radius * 10, radius * 10);
    ctx.fillStyle = css(mixColor(warm, [255, 255, 255], 0.35));
    ctx.beginPath();
    ctx.arc(x, sunY, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  if (night > 0) {
    const x = width * 0.2;
    const y = height * Math.min(0.36, -0.1 + night * 0.46);
    ctx.globalAlpha = night;
    const halo = ctx.createRadialGradient(x, y, radius * 0.7, x, y, radius * 3);
    halo.addColorStop(0, "rgba(246,240,220,0.3)");
    halo.addColorStop(1, "rgba(246,240,220,0)");
    ctx.fillStyle = halo;
    ctx.fillRect(x - radius * 3, y - radius * 3, radius * 6, radius * 6);
    ctx.fillStyle = "#f6f0dc";
    ctx.beginPath();
    ctx.arc(x, y, radius * 0.78, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(190,180,160,0.45)";
    for (const [dx, dy, size] of [[-0.25, -0.2, 0.16], [0.22, 0.1, 0.22], [-0.12, 0.34, 0.1]]) {
      ctx.beginPath();
      ctx.arc(x + dx * radius, y + dy * radius, size * radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}

function drawClouds(ctx: CanvasRenderingContext2D, { view, world, time }: Scene, night: number) {
  const { width, height, scale } = view;
  const climbed = (world.camera + world.viewHeight * 0.22) * scale;
  const loop = height * 2.6;
  ctx.fillStyle = css(mixColor([255, 255, 255], hex("#7f8cc9"), night));
  for (const cloud of clouds) {
    const span = width + cloud.size * 3;
    const x = ((cloud.x * span + time * cloud.speed) % span) - cloud.size * 1.5;
    const y = ((((height * 0.62 - cloud.y * loop + climbed * cloud.near) % loop) + loop) % loop) - cloud.size;
    if (y > height + cloud.size) {
      continue;
    }
    ctx.globalAlpha = (cloud.near > 0.4 ? 0.7 : 0.42) * (1 - night * 0.62);
    traceCloud(ctx, x, y, cloud.size, cloud.shape);
  }
  ctx.globalAlpha = 1;
}

function drawHills(ctx: CanvasRenderingContext2D, view: View, ground: number, climbed: number) {
  const { width, height } = view;
  const hills = [
    { color: "#bfe3cf", rise: 92, near: 0.5, length: 430, shift: 40 },
    { color: "#98d3a4", rise: 48, near: 0.72, length: 290, shift: 190 },
  ];
  for (const { color, rise, near, length, shift } of hills) {
    const base = ground - climbed * (1 - near);
    if (base - rise > height) {
      continue;
    }
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, height);
    for (let x = 0; x <= width + 16; x += 16) {
      ctx.lineTo(x, base - rise * (0.55 + 0.3 * Math.sin((x + shift) / length * 3) + 0.15 * Math.sin((x + shift) / length * 7)));
    }
    ctx.lineTo(width, height);
    ctx.fill();
  }
}

function drawIsland(ctx: CanvasRenderingContext2D, island: Island, y: number, night: number, time: number) {
  const { width, kind, seed, landed } = island;
  const half = width / 2;
  const tint = (color: string) => css(mixColor(hex(color), NIGHT_TINT, night * 0.26));
  const isDry = kind === "dry";
  const grass = isDry ? ["#e3cf6b", "#c9ac46"] : ["#8fd65a", "#5fae3c"];
  const dip = Math.exp(-landed * 5) * Math.sin(landed * 16) * 9;

  ctx.save();
  ctx.translate(island.x, y + dip);
  if (island.falling) {
    ctx.globalAlpha = clamp01(1.3 - landed * 1.4);
    ctx.rotate(landed * (seed % 2 < 1 ? 0.5 : -0.5));
  }

  if (kind === "drift") {
    // An island on a cloud, because it is the one that moves.
    ctx.fillStyle = css(mixColor(hex("#ffffff"), hex("#8c98d4"), night * 0.8), 0.95);
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const at = -half * 0.86 + (i / 4) * half * 1.72;
      const radius = 11 + ((seed * (i + 3)) % 7) + (i === 2 ? 4 : 0);
      ctx.moveTo(at + radius, 11);
      ctx.arc(at, 11, radius, 0, Math.PI * 2);
    }
    ctx.fill();
  } else {
    const depth = width * 0.3 + (seed % 9);
    const lean = ((seed % 13) / 13 - 0.5) * width * 0.3;
    const earth = ctx.createLinearGradient(0, 0, 0, depth);
    earth.addColorStop(0, tint(isDry ? "#c79a62" : "#a9744a"));
    earth.addColorStop(1, tint(isDry ? "#94683f" : "#6f4630"));
    ctx.fillStyle = earth;
    ctx.beginPath();
    ctx.moveTo(-half + 4, 4);
    ctx.quadraticCurveTo(-half + 8, depth * 0.55, -half * 0.42 + lean, depth * 0.72);
    ctx.quadraticCurveTo(lean, depth * 1.16, half * 0.34 + lean, depth * 0.78);
    ctx.quadraticCurveTo(half - 8, depth * 0.5, half - 4, 4);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.16)";
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.ellipse(((seed * (i + 2)) % (width * 0.6)) - width * 0.3, 14 + ((seed * (i + 5)) % 9), 4.5, 2.6, 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
    if (isDry) {
      ctx.strokeStyle = "rgba(80,48,24,0.6)";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-width * 0.12, 4);
      ctx.lineTo(-width * 0.05, 14);
      ctx.lineTo(-width * 0.1, 24);
      ctx.moveTo(width * 0.2, 5);
      ctx.lineTo(width * 0.15, 17);
      ctx.stroke();
    }
  }

  // Blades behind the turf, so that they grow out of it.
  const count = Math.round(width / 5);
  ctx.lineCap = "round";
  ctx.lineWidth = 2.2;
  for (const tone of [1, 0]) {
    ctx.strokeStyle = tint(grass[tone]);
    ctx.beginPath();
    for (let i = tone; i < count; i += 2) {
      const at = -half + 6 + (i / (count - 1)) * (width - 12);
      const height = 6 + ((seed * (i + 1)) % 8);
      const sway = Math.sin(time * 1.8 + (island.x + at) * 0.03) * 2.2 + ((seed * i) % 5) - 2.5;
      ctx.moveTo(at, 3);
      ctx.quadraticCurveTo(at, -height * 0.5, at + sway, -height);
    }
    ctx.stroke();
  }

  const turf = ctx.createLinearGradient(0, -3, 0, 14);
  turf.addColorStop(0, tint(grass[0]));
  turf.addColorStop(1, tint(grass[1]));
  ctx.fillStyle = turf;
  ctx.beginPath();
  ctx.moveTo(-half + 7, -2);
  ctx.lineTo(half - 7, -2);
  ctx.quadraticCurveTo(half + 3, 0, half - 2, 9);
  const drops = Math.max(4, Math.round(width / 17));
  for (let i = drops; i > 0; i--) {
    const from = -half + 2 + (i / drops) * (width - 4);
    const to = -half + 2 + ((i - 1) / drops) * (width - 4);
    ctx.quadraticCurveTo((from + to) / 2, 15 + ((seed * i) % 6), to, 9);
  }
  ctx.quadraticCurveTo(-half - 3, 0, -half + 7, -2);
  ctx.fill();

  if (island.daisy !== null) {
    const squash = 1 - Math.exp(-landed * 7) * 0.7;
    ctx.strokeStyle = tint("#4c9434");
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(island.daisy, 0);
    ctx.lineTo(island.daisy, -15 * squash);
    ctx.stroke();
    drawFlower(ctx, island.daisy, -17 * squash, 14, "daisy");
  }
  ctx.restore();
}

function drawClover(ctx: CanvasRenderingContext2D, x: number, y: number, golden: boolean, time: number) {
  const size = golden ? 9 : 6.4;
  ctx.save();
  ctx.translate(x, y + Math.sin(time * 2.6 + x) * 3);
  ctx.rotate(Math.sin(time * 1.7 + x) * 0.16);
  if (golden) {
    const glow = ctx.createRadialGradient(0, 0, 4, 0, 0, 30);
    glow.addColorStop(0, "rgba(255,226,120,0.75)");
    glow.addColorStop(1, "rgba(255,226,120,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(-30, -30, 60, 60);
  }
  ctx.strokeStyle = golden ? "#c98f1c" : "#2f7d33";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(2, size, size * 0.8, size * 2);
  ctx.stroke();
  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.rotate(Math.PI / 4 + (i * Math.PI) / 2);
    ctx.fillStyle = golden ? "#ffd34d" : "#43b04a";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-size * 1.3, -size * 0.7, -size * 0.8, -size * 1.9, 0, -size * 1.25);
    ctx.bezierCurveTo(size * 0.8, -size * 1.9, size * 1.3, -size * 0.7, 0, 0);
    ctx.fill();
    ctx.strokeStyle = golden ? "rgba(255,255,255,0.7)" : "rgba(214,255,190,0.65)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.2);
    ctx.lineTo(0, -size * 0.95);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

function drawStorm(ctx: CanvasRenderingContext2D, x: number, y: number, time: number, phase: number) {
  const beat = (time * 0.9 + phase) % 1.1;
  const isFlashing = beat < 0.16;
  // The glow and the bolt never go out, so that it is not taken for one of the clouds behind.
  const glow = ctx.createRadialGradient(x, y + 8, 10, x, y + 8, 62);
  glow.addColorStop(0, isFlashing ? "rgba(255,236,150,0.75)" : "rgba(255,214,90,0.34)");
  glow.addColorStop(1, "rgba(255,214,90,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(x - 62, y - 54, 124, 124);
  ctx.fillStyle = isFlashing ? "#ffffff" : "#ffd84a";
  ctx.beginPath();
  ctx.moveTo(x + 5, y + 6);
  ctx.lineTo(x - 10, y + 25);
  ctx.lineTo(x - 1, y + 25);
  ctx.lineTo(x - 6, y + 41);
  ctx.lineTo(x + 11, y + 20);
  ctx.lineTo(x + 2, y + 20);
  ctx.lineTo(x + 10, y + 6);
  ctx.fill();
  ctx.fillStyle = "#39364f";
  traceCloud(ctx, x, y + 3, 41, 1);
  ctx.fillStyle = "#5f5a80";
  traceCloud(ctx, x, y - 2, 38, 1);
}

function drawGoat(ctx: CanvasRenderingContext2D, scene: Scene, x: number, y: number) {
  const { world, goat: image, isIdle, time, hop } = scene;
  const { goat } = world;
  const bounce = isIdle ? Math.sin(time * 2.2) * 0.014 : Math.exp(-goat.jumped * 8) * Math.cos(goat.jumped * 20) * 0.26;
  const stretch = isIdle ? 0 : Math.min(0.08, Math.abs(goat.vy) / 9000);
  const size = GOAT * 1.52;
  const zoom = 1 + scene.near * 0.55;

  ctx.save();
  ctx.translate(x, y - hop + scene.near * 12);
  ctx.scale(zoom, zoom);
  if (goat.bubble) {
    const middle = -GOAT * 0.5;
    const shine = ctx.createRadialGradient(-12, middle - 14, 4, 0, middle, 46);
    shine.addColorStop(0, "rgba(255,246,205,0.55)");
    shine.addColorStop(0.7, "rgba(255,222,120,0.16)");
    shine.addColorStop(1, "rgba(255,205,80,0.5)");
    ctx.fillStyle = shine;
    ctx.strokeStyle = "rgba(255,236,170,0.95)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, middle, 43 + Math.sin(time * 4) * 1.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.rotate(goat.shocked ? time * 5 : isIdle ? 0 : (goat.vx / 390) * 0.16);
  // The drawing looks to the left.
  ctx.scale(-goat.facing * (1 + bounce - stretch), 1 - bounce + stretch);
  if (image) {
    ctx.drawImage(image, -size * 0.477, -size * 0.815, size, size);
  }
  ctx.restore();
}

export function drawScene(ctx: CanvasRenderingContext2D, scene: Scene, ratio: number) {
  const { world, view, meadow, particles, time, best } = scene;
  const { width, height, scale, left } = view;
  const climbed = Math.max(0, world.camera + world.viewHeight * 0.22);
  const metres = climbed / UNITS_PER_METRE;
  const night = clamp01((metres - 260) / 190);
  const ground = height + world.camera * scale;
  const toY = (y: number) => world.viewHeight - (y - world.camera);
  const isMeadowVisible = ground - 60 < height;

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  drawSky(ctx, scene, metres, night);
  drawClouds(ctx, scene, night);
  drawHills(ctx, view, ground, climbed * scale);

  if (isMeadowVisible) {
    drawBlades(ctx, meadow.back, ground, time, ["#6fbb4b", "#7fca57", "#62ad42", "#8dd363"]);
    const soil = ctx.createLinearGradient(0, ground, 0, height + 20);
    soil.addColorStop(0, "#6cb648");
    soil.addColorStop(1, "#357a32");
    ctx.fillStyle = soil;
    ctx.fillRect(0, ground, width, Math.max(0, height - ground));
  }

  ctx.setTransform(ratio * scale, 0, 0, ratio * scale, ratio * left, 0);

  if (!scene.isIdle && best.height > 0) {
    const y = toY(best.height);
    if (y > -20 && y < world.viewHeight + 20) {
      ctx.strokeStyle = ctx.fillStyle = "rgba(255,255,255,0.8)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 8]);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(WIDTH, y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = "600 12px system-ui, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(best.label, 8, y - 8);
    }
  }

  if (!scene.isIdle) {
    for (const island of world.islands) {
      if (island.kind !== "meadow") {
        drawIsland(ctx, island, toY(island.y), night, time);
      }
    }
    for (const { x, y, golden } of world.clovers) {
      drawClover(ctx, x, toY(y), golden, time);
    }
    for (const storm of world.storms) {
      drawStorm(ctx, storm.x, toY(storm.y), time, storm.phase);
    }
  }

  const { goat } = world;
  const goatY = toY(goat.y);
  // Half out of one side, half in by the other.
  for (const shift of [0, goat.x < 40 ? WIDTH : goat.x > WIDTH - 40 ? -WIDTH : 0]) {
    const x = goat.x + shift;
    if (shift === 0 || (x > -50 && x < WIDTH + 50)) {
      const outside = Math.max(0, -x, x - WIDTH);
      const inside = Math.min(x, WIDTH - x);
      ctx.globalAlpha = left > 0 ? clamp01(0.5 + inside / 60 - outside / 60) : 1;
      drawGoat(ctx, scene, x, goatY);
    }
    if (shift === 0 && goat.x >= 40 && goat.x <= WIDTH - 40) {
      break;
    }
  }
  ctx.globalAlpha = 1;

  for (const particle of particles) {
    const left = 1 - particle.age / particle.life;
    ctx.globalAlpha = Math.min(1, left * 1.6);
    ctx.fillStyle = particle.color;
    if (particle.text) {
      ctx.font = "700 17px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(particle.text, particle.x, toY(particle.y));
    } else {
      ctx.beginPath();
      ctx.arc(particle.x, toY(particle.y), particle.size * (0.4 + left * 0.6), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  if (isMeadowVisible) {
    drawBlades(ctx, meadow.front, ground, time, ["#4f9f3f", "#5fb047", "#3f8b38", "#74c152"]);
    drawFlowers(ctx, meadow.flowers, ground, time);
  }
}
