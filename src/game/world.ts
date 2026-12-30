// The rules of the game, without drawing. Lengths are in units: the world is WIDTH wide, `y` grows upwards
// from the meadow and 10 units are a metre.

export const WIDTH = 400;
export const GOAT = 58;
export const UNITS_PER_METRE = 10;

const GRAVITY = 1500;
const JUMP = 760;
const DAISY_JUMP = 1150;
const RESCUE_JUMP = 1280;
const RUN_SPEED = 390;
const DRAG_SPEED = 900;
/** Height at which the game is as hard as it gets. */
const HARDEST = 9000;
const CLOVER_POINTS = 5;
const STORM_POINTS = 10;

/** The meadow is where every game starts, and spans the whole width. */
export type IslandKind = "meadow" | "grass" | "drift" | "dry";

export type Island = {
  x: number;
  y: number;
  width: number;
  kind: IslandKind;
  speed: number;
  /** Seconds since the goat last landed on it. */
  landed: number;
  /** Where the daisy that throws the goat up grows, from the middle. */
  daisy: number | null;
  /** Dry islands fall after one landing. */
  falling: boolean;
  fallSpeed: number;
  seed: number;
};

export type Clover = { x: number; y: number; golden: boolean };
export type Storm = { x: number; y: number; home: number; phase: number };

export type WorldEvent =
  | { type: "land"; x: number; y: number; kind: IslandKind }
  | { type: "daisy"; x: number; y: number }
  | { type: "clover"; x: number; y: number; points: number }
  | { type: "bubble"; x: number; y: number }
  | { type: "pop"; x: number; y: number }
  | { type: "stomp"; x: number; y: number; points: number }
  | { type: "shock"; x: number; y: number }
  | { type: "over" };

export type World = {
  viewHeight: number;
  goat: {
    x: number;
    y: number;
    vx: number;
    vy: number;
    facing: -1 | 1;
    /** Seconds since the last jump, for the squash. */
    jumped: number;
    bubble: boolean;
    shocked: boolean;
  };
  islands: Island[];
  clovers: Clover[];
  storms: Storm[];
  /** Height of the bottom of the view. */
  camera: number;
  height: number;
  points: number;
  /** Clovers eaten. */
  eaten: number;
  time: number;
  isOver: boolean;
  events: WorldEvent[];
  random: () => number;
  next: { y: number; kind: IslandKind; x: number; goldenAt: number };
};

export type Steering = {
  /** From the keyboard, -1 to 1. */
  axis: number;
  /** Where the pointer wants the goat, or null. */
  target: number | null;
};

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));
const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;

/** The goat leaves by one side and comes back by the other, so nothing is further than half the world. */
export function sideways(from: number, to: number) {
  const distance = (((to - from) % WIDTH) + WIDTH) % WIDTH;
  return distance > WIDTH / 2 ? distance - WIDTH : distance;
}

function island(x: number, y: number, width: number, kind: IslandKind, seed: number): Island {
  return { x, y, width, kind, speed: 0, landed: 9, daisy: null, falling: false, fallSpeed: 0, seed };
}

/** Where the view stands when the goat is in the meadow. */
export function getMeadowCamera(viewHeight: number) {
  return -viewHeight * 0.22;
}

export function createWorld(viewHeight: number, random: () => number = Math.random): World {
  const world: World = {
    viewHeight,
    goat: { x: WIDTH / 2, y: 0, vx: 0, vy: JUMP, facing: 1, jumped: 0, bubble: false, shocked: false },
    islands: [island(WIDTH / 2, 0, WIDTH * 2, "meadow", 1)],
    clovers: [],
    storms: [],
    camera: getMeadowCamera(viewHeight),
    height: 0,
    points: 0,
    eaten: 0,
    time: 0,
    isOver: false,
    events: [],
    random,
    next: { y: 0, kind: "grass", x: WIDTH / 2, goldenAt: 700 },
  };
  grow(world);
  return world;
}

/** Adds rows above the view. Every row can be reached from the one below it. */
function grow(world: World) {
  const { random, next } = world;

  while (next.y < world.camera + world.viewHeight + 300) {
    const difficulty = clamp(next.y / HARDEST, 0, 1);
    const from = next.y;
    const gap = mix(84, 134, difficulty) + random() * 26;
    const width = mix(108, 62, difficulty) + random() * 14;
    const margin = width / 2 + 4;
    // Away from the last one, so that there is always somewhere to steer.
    const shift = (random() < 0.5 ? -1 : 1) * mix(60, 175, random());
    let x = next.x + shift;
    if (x < margin || x > WIDTH - margin) {
      x = next.x - shift;
    }
    x = clamp(x, margin, WIDTH - margin);

    const roll = random();
    let kind: IslandKind = "grass";
    if (from > 900 && roll < mix(0.1, 0.34, difficulty)) {
      kind = "drift";
    } else if (from > 1500 && roll > 1 - mix(0.08, 0.3, difficulty) && next.kind !== "dry") {
      kind = "dry";
    }

    const row = island(x, from + gap, width, kind, random() * 1000);
    if (kind === "drift") {
      row.speed = (random() < 0.5 ? -1 : 1) * mix(38, 105, difficulty) * mix(0.8, 1.2, random());
    } else if (kind === "grass" && from > 300 && random() < 0.09) {
      row.daisy = (random() - 0.5) * (width - 46);
    }
    world.islands.push(row);

    // A second way up, more often at the start.
    const other = x + WIDTH / 2 + (random() - 0.5) * 60;
    const otherX = other > WIDTH - margin ? other - WIDTH : other;
    if (kind !== "drift" && random() < mix(0.5, 0.12, difficulty) && otherX > margin && Math.abs(sideways(x, otherX)) > 110) {
      world.islands.push(island(otherX, from + gap + (random() - 0.5) * 30, width * 0.86, "grass", random() * 1000));
    }

    const isGolden = from > next.goldenAt;
    if (isGolden) {
      world.clovers.push({ x: clamp(WIDTH - x, 30, WIDTH - 30), y: from + gap + 70, golden: true });
      next.goldenAt = from + mix(1500, 2600, random());
    } else if (random() < 0.4) {
      const lean = (random() - 0.5) * 34;
      for (let i = 0; i < 3; i++) {
        world.clovers.push({ x: clamp(x + lean * i, 16, WIDTH - 16), y: from + gap + 62 + i * 32, golden: false });
      }
    }

    if (from > 2400 && !isGolden && random() < mix(0.07, 0.2, difficulty)) {
      const home = (x + WIDTH / 2) % WIDTH;
      world.storms.push({ x: home, y: from + gap * 0.5, home, phase: random() * 6 });
    }

    next.y = from + gap;
    next.kind = kind;
    next.x = x;
  }
}

function jump(world: World, speed: number) {
  world.goat.vy = speed;
  world.goat.jumped = 0;
}

function steer(world: World, { axis, target }: Steering, dt: number) {
  const { goat } = world;
  if (target !== null) {
    goat.vx = clamp((target - goat.x) * 16, -DRAG_SPEED, DRAG_SPEED);
  } else {
    const wanted = axis * RUN_SPEED;
    const change = (axis === 0 ? 1900 : 3000) * dt;
    goat.vx += clamp(wanted - goat.vx, -change, change);
  }
  if (Math.abs(goat.vx) > 40) {
    goat.facing = goat.vx > 0 ? 1 : -1;
  }
}

/** Moves the world on by `dt` seconds. Returns how far the goat was carried when it crossed a side. */
export function step(world: World, steering: Steering, dt: number) {
  if (world.isOver) {
    return 0;
  }

  const { goat } = world;
  let carried = 0;
  world.time += dt;
  goat.jumped += dt;

  if (goat.shocked) {
    goat.vx *= 0.98;
  } else {
    steer(world, steering, dt);
  }

  const before = goat.y;
  goat.vy = Math.max(goat.vy - GRAVITY * dt, -1000);
  goat.x += goat.vx * dt;
  goat.y += goat.vy * dt;
  if (goat.x < 0 || goat.x > WIDTH) {
    carried = goat.x < 0 ? WIDTH : -WIDTH;
    goat.x += carried;
  }

  for (const row of world.islands) {
    row.landed += dt;
    if (row.falling) {
      row.fallSpeed += 900 * dt;
      row.y -= row.fallSpeed * dt;
      continue;
    }
    if (row.speed) {
      row.x += row.speed * dt;
      if (row.x < row.width / 2 || row.x > WIDTH - row.width / 2) {
        row.x = clamp(row.x, row.width / 2, WIDTH - row.width / 2);
        row.speed *= -1;
      }
    }

    const reach = Math.abs(sideways(row.x, goat.x)) < row.width / 2 + 13;
    if (goat.shocked || goat.vy > 0 || !reach || before < row.y || goat.y > row.y) {
      continue;
    }
    goat.y = row.y;
    row.landed = 0;
    if (row.daisy !== null && Math.abs(goat.x - row.x - row.daisy) < 25) {
      jump(world, DAISY_JUMP);
      world.events.push({ type: "daisy", x: row.x + row.daisy, y: row.y });
    } else {
      jump(world, JUMP);
      world.events.push({ type: "land", x: goat.x, y: row.y, kind: row.kind });
    }
    row.falling = row.kind === "dry";
    break;
  }

  const middle = goat.y + GOAT * 0.45;
  world.clovers = world.clovers.filter((clover) => {
    if (goat.shocked || Math.hypot(sideways(clover.x, goat.x), clover.y - middle) > (clover.golden ? 40 : 34)) {
      return true;
    }
    if (clover.golden) {
      goat.bubble = true;
      world.events.push({ type: "bubble", x: clover.x, y: clover.y });
    } else {
      world.points += CLOVER_POINTS;
      world.eaten += 1;
      world.events.push({ type: "clover", x: clover.x, y: clover.y, points: CLOVER_POINTS });
    }
    return false;
  });

  world.storms = world.storms.filter((storm) => {
    storm.x = storm.home + Math.sin(world.time * 0.9 + storm.phase) * 22;
    const isTouching = Math.abs(sideways(storm.x, goat.x)) < 44 && Math.abs(storm.y - middle) < 38;
    if (goat.shocked || !isTouching) {
      return true;
    }
    if (goat.vy < 0 && goat.y > storm.y - 6) {
      jump(world, JUMP * 1.15);
      world.points += STORM_POINTS;
      world.events.push({ type: "stomp", x: storm.x, y: storm.y, points: STORM_POINTS });
    } else if (goat.bubble) {
      goat.bubble = false;
      world.events.push({ type: "pop", x: goat.x, y: middle });
    } else {
      goat.shocked = true;
      goat.vy = 240;
      world.events.push({ type: "shock", x: storm.x, y: storm.y });
    }
    return false;
  });

  world.height = Math.max(world.height, goat.y);
  const wanted = goat.y - world.viewHeight * 0.46;
  if (wanted > world.camera) {
    world.camera += (wanted - world.camera) * Math.min(1, dt * 9);
  }

  if (goat.y < world.camera - GOAT) {
    if (goat.bubble && !goat.shocked) {
      goat.bubble = false;
      goat.y = world.camera - GOAT;
      jump(world, RESCUE_JUMP);
      world.events.push({ type: "pop", x: goat.x, y: world.camera });
    } else {
      world.isOver = true;
      world.events.push({ type: "over" });
    }
  }

  const floor = world.camera - 120;
  world.islands = world.islands.filter(({ y }) => y > floor);
  world.clovers = world.clovers.filter(({ y }) => y > floor);
  world.storms = world.storms.filter(({ y }) => y > floor);
  grow(world);
  return carried;
}

export function getMetres(world: World) {
  return Math.floor(world.height / UNITS_PER_METRE);
}

export function getScore(world: World) {
  return getMetres(world) + world.points;
}
