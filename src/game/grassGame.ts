import { drawScene, NIGHT_FROM, type Particle, type Scene, type View } from "./draw";
import { bendMeadow, createMeadow, type Push } from "./meadow";
import {
  createWorld,
  getMeadowCamera,
  getMetres,
  getScore,
  GOAT,
  step,
  UNITS_PER_METRE,
  WIDTH,
  type World,
  type WorldEvent,
} from "./world";

export type GameState = "idle" | "playing" | "paused" | "over";
export type GameResult = { score: number; metres: number; clovers: number };
export type GameHint = "bubble" | "storm";
export type Best = { score: number; metres: number };

export type GrassGame = {
  start: () => void;
  pause: () => void;
  resume: () => void;
  leave: () => void;
  destroy: () => void;
};

type Options = {
  canvas: HTMLCanvasElement;
  /** Where the pointer is followed; the canvas may have things on top. */
  surface: HTMLElement;
  bestLabel: string;
  best: Best;
  onScore: (score: number) => void;
  onState: (state: GameState, result?: GameResult) => void;
  onNight: (isNight: boolean) => void;
  onHint: (hint: GameHint) => void;
};

const STEP = 1 / 120;
/** The finger moves the goat by more than it moves itself, to need less room. */
const DRAG_GAIN = 1.35;
const FADE = 0.22;

const keyDirections: Record<string, "left" | "right"> = {
  ArrowLeft: "left",
  KeyA: "left",
  ArrowRight: "right",
  KeyD: "right",
};

/** The goat, drawn once at the size it is used, with an outline that shows against the sky. */
async function loadGoat() {
  const response = await fetch("/Goat.svg");
  if (!response.ok) {
    throw new Error("Goat.svg did not load");
  }
  const svg = (await response.text())
    .replaceAll("#e6f2ff", "#a9c6e2")
    .replace(/width="[^"]*" height="[^"]*"/, 'width="360" height="360"');
  const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 360;
    sprite.getContext("2d")!.drawImage(image, 0, 0, 360, 360);
    return sprite;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function createGrassGame(options: Options): GrassGame {
  const { canvas, surface } = options;
  const ctx = canvas.getContext("2d")!;
  const isCalm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let state: GameState = "idle";
  let view: View = { width: 1, height: 1, scale: 1, left: 0 };
  let ratio = 1;
  let world: World;
  let frame = 0;
  let last = 0;
  let behind = 0;
  let isVisible = false;
  /** How much of the canvas is on screen, 0 to 1. */
  let shown = 0;
  /** The page scrolls to the game as it starts, so it only pauses if it leaves after that. */
  let wasInFull = false;
  let score = 0;
  let isNight = false;
  /** Runs while the view goes back to the meadow: the change happens halfway. */
  let fade: { age: number; then: (() => void) | null } | null = null;
  const best = { ...options.best };
  const particles: Particle[] = [];
  const hinted = new Set<GameHint>();
  const held = { left: false, right: false };
  let pointer: { x: number; y: number } | null = null;
  let target: number | null = null;
  let drag: { id: number; x: number; from: number } | null = null;

  const scene: Scene = {
    world: createWorld(700),
    view,
    meadow: createMeadow(1, 1),
    particles,
    goat: null,
    time: 0,
    isIdle: true,
    hop: 0,
    near: 1,
    best: { height: 0, label: "" },
  };
  world = scene.world;

  const setState = (next: GameState, result?: GameResult) => {
    state = next;
    options.onState(next, result);
  };

  const setNight = (next: boolean) => {
    if (next !== isNight) {
      isNight = next;
      options.onNight(next);
    }
  };

  const resetWorld = () => {
    world = scene.world = createWorld(view.height / view.scale);
    scene.best = { height: best.metres * UNITS_PER_METRE, label: `${options.bestLabel} · ${best.metres} m` };
    particles.length = 0;
    target = null;
    drag = null;
    behind = 0;
    score = 0;
    options.onScore(0);
    setNight(false);
  };

  const resize = () => {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height || (width === view.width && height === view.height)) {
      return;
    }
    ratio = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    const scale = Math.min(width / WIDTH, height / 640);
    view = scene.view = { width, height, scale, left: (width - WIDTH * scale) / 2 };
    world.viewHeight = height / scale;
    if (state === "idle") {
      world.camera = getMeadowCamera(world.viewHeight);
    }
    scene.meadow = createMeadow(width, -getMeadowCamera(world.viewHeight) * scale);
    wake();
  };

  const burst = (x: number, y: number, count: number, color: string, speed: number, size = 4) => {
    if (isCalm) {
      return;
    }
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const force = speed * (0.35 + Math.random() * 0.65);
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * force,
        vy: Math.sin(angle) * force * 0.7 + speed * 0.3,
        age: 0,
        life: 0.35 + Math.random() * 0.4,
        size: size * (0.5 + Math.random() * 0.7),
        color,
        fall: 420,
      });
    }
  };

  const say = (x: number, y: number, text: string) => {
    particles.push({ x, y, vx: 0, vy: 60, age: 0, life: 0.8, size: 0, color: "#ffffff", fall: 0, text });
  };

  const hint = (name: GameHint) => {
    if (!hinted.has(name)) {
      hinted.add(name);
      options.onHint(name);
    }
  };

  const react = (event: WorldEvent) => {
    switch (event.type) {
      case "land":
        burst(event.x, event.y + 3, 7, event.kind === "dry" ? "#d9c063" : event.kind === "drift" ? "#ffffff" : "#8fd65a", 90, 3);
        break;
      case "daisy":
        burst(event.x, event.y + 18, 16, "#ffffff", 210);
        break;
      case "clover":
        burst(event.x, event.y, 7, "#5cc25f", 130, 3);
        say(event.x, event.y + 12, `+${event.points}`);
        break;
      case "bubble":
        burst(event.x, event.y, 16, "#ffd34d", 190);
        hint("bubble");
        break;
      case "pop":
        burst(event.x, event.y, 22, "#ffe9a3", 260);
        break;
      case "stomp":
        burst(event.x, event.y, 16, "#5c668a", 200, 6);
        say(event.x, event.y + 24, `+${event.points}`);
        break;
      case "shock":
        burst(event.x, event.y, 20, "#ffdf5a", 240);
        break;
      case "over":
        finish();
        break;
    }
  };

  const finish = () => {
    const result = { score: getScore(world), metres: getMetres(world), clovers: world.eaten };
    best.score = Math.max(best.score, result.score);
    best.metres = Math.max(best.metres, result.metres);
    setState("over", result);
  };

  const play = (dt: number) => {
    behind += dt;
    while (behind >= STEP && !world.isOver) {
      behind -= STEP;
      const axis = Number(held.right) - Number(held.left);
      const carried = step(world, { axis, target: axis ? null : target }, STEP);
      if (carried && target !== null) {
        target += carried;
        if (drag) {
          drag.from += carried;
        }
      }
    }
    world.events.splice(0).forEach(react);
    const next = getScore(world);
    if (next !== score) {
      score = next;
      options.onScore(score);
    }
    if (world.storms.some(({ y }) => y < world.camera + world.viewHeight)) {
      hint("storm");
    }
    setNight((world.camera + world.viewHeight * 0.22) / UNITS_PER_METRE > NIGHT_FROM);
  };

  const idle = () => {
    const { goat } = world;
    const beat = scene.time % 5;
    scene.hop = !isCalm && beat < 0.42 ? Math.sin((beat / 0.42) * Math.PI) * 20 : 0;
    if (pointer) {
      const x = (pointer.x - view.left) / view.scale;
      if (Math.abs(x - goat.x) > 24) {
        goat.facing = x > goat.x ? 1 : -1;
      }
    }
  };

  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    if (!isCalm) {
      scene.time += state === "paused" ? 0 : dt;
    }

    if (state === "playing" && !fade?.then) {
      play(dt);
    } else if (state === "idle") {
      idle();
    }
    scene.isIdle = state === "idle" && !fade?.then;
    if (!scene.isIdle) {
      scene.hop = 0;
    }
    scene.near = scene.isIdle ? 1 : Math.max(0, scene.near - dt * 3.5);

    if (state !== "paused") {
      for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];
        particle.age += dt;
        particle.vy -= particle.fall * dt;
        particle.x += particle.vx * dt;
        particle.y += particle.vy * dt;
        if (particle.age >= particle.life) {
          particles.splice(i, 1);
        }
      }
    }

    const ground = view.height + world.camera * view.scale;
    if (ground < view.height + 60) {
      const pushes: Push[] = [];
      if (pointer && !drag) {
        pushes.push({ ...pointer, radius: 96 });
      }
      if (world.goat.y < 40) {
        const y = ground - (world.goat.y + scene.hop) * view.scale;
        pushes.push({ x: view.left + world.goat.x * view.scale, y: y + 8, radius: GOAT * 0.62 * (1 + scene.near * 0.55) * view.scale });
      }
      bendMeadow(scene.meadow, pushes, ground, dt);
    }

    drawScene(ctx, scene, ratio);

    if (fade) {
      fade.age += dt;
      if (fade.then && fade.age >= FADE) {
        fade.then();
        fade.then = null;
      }
      const cover = fade.then ? fade.age / FADE : 2 - fade.age / FADE;
      if (cover <= 0) {
        fade = null;
      } else {
        // Fades the drawing itself, so that the page shows through.
        ctx.globalCompositeOperation = "destination-in";
        ctx.fillStyle = `rgba(0,0,0,${1 - Math.min(1, cover)})`;
        ctx.fillRect(0, 0, view.width, view.height);
        ctx.globalCompositeOperation = "source-over";
      }
    }

    frame = isVisible && (state !== "paused" || particles.length) ? requestAnimationFrame(tick) : 0;
  };

  function wake() {
    if (!frame && isVisible) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  const goBack = (then: () => void) => {
    if (state === "idle" || (!world.isOver && world.height < 20)) {
      then();
    } else {
      fade = { age: 0, then };
    }
    wake();
  };

  const start = () => {
    if (fade?.then) {
      return;
    }
    wasInFull = shown > 0.9;
    goBack(resetWorld);
    setState("playing");
  };

  const pause = () => {
    if (state === "playing") {
      held.left = held.right = false;
      drag = null;
      setState("paused");
    }
  };

  const resume = () => {
    if (state === "paused") {
      setState("playing");
      wake();
    }
  };

  const leave = () => {
    if (state !== "idle") {
      goBack(resetWorld);
      setState("idle");
    }
  };

  const toLocal = ({ clientX, clientY }: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    return { x: clientX - rect.left, y: clientY - rect.top };
  };
  const isControl = ({ target: element }: Event) => element instanceof Element && element.closest("button, a") !== null;

  const onPointerDown = (event: PointerEvent) => {
    if (isControl(event)) {
      return;
    }
    pointer = toLocal(event);
    if (state === "playing" && event.pointerType !== "mouse") {
      drag = { id: event.pointerId, x: pointer.x, from: world.goat.x };
      target = world.goat.x;
      surface.setPointerCapture(event.pointerId);
    } else if (state === "idle") {
      const x = view.left + world.goat.x * view.scale;
      const y = view.height + (world.camera - GOAT / 2) * view.scale;
      if (Math.hypot(pointer.x - x, pointer.y - y) < GOAT * view.scale) {
        surface.dispatchEvent(new CustomEvent("goat"));
      }
    }
  };

  const onPointerMove = (event: PointerEvent) => {
    pointer = toLocal(event);
    if (state !== "playing") {
      return;
    }
    if (drag?.id === event.pointerId) {
      target = drag.from + ((pointer.x - drag.x) / view.scale) * DRAG_GAIN;
    } else if (event.pointerType === "mouse" && (event.movementX || event.movementY)) {
      target = Math.min(WIDTH - 1, Math.max(1, (pointer.x - view.left) / view.scale));
    }
  };

  const onPointerEnd = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") {
      pointer = null;
      if (drag?.id === event.pointerId) {
        drag = null;
        target = null;
      }
    }
  };

  const onPointerLeave = () => {
    pointer = null;
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (state !== "playing" || event.metaKey || event.ctrlKey || event.altKey) {
      return;
    }
    const direction = keyDirections[event.code];
    if (direction) {
      held[direction] = true;
      target = null;
    }
    // These would scroll the page away from the game.
    if (direction || ["ArrowUp", "ArrowDown", "Space"].includes(event.code)) {
      event.preventDefault();
    }
  };

  const onKeyUp = (event: KeyboardEvent) => {
    const direction = keyDirections[event.code];
    if (direction) {
      held[direction] = false;
    }
  };

  const onHidden = () => {
    if (document.hidden) {
      pause();
    }
  };

  const visibility = new IntersectionObserver(
    ([entry]) => {
      isVisible = entry.isIntersecting;
      shown = entry.intersectionRatio;
      wasInFull ||= shown > 0.9;
      if (!isVisible || (wasInFull && shown < 0.6)) {
        pause();
      }
      wake();
    },
    { threshold: [0, 0.6, 0.92] },
  );
  const sizes = new ResizeObserver(resize);

  surface.addEventListener("pointerdown", onPointerDown);
  surface.addEventListener("pointermove", onPointerMove);
  surface.addEventListener("pointerup", onPointerEnd);
  surface.addEventListener("pointercancel", onPointerEnd);
  surface.addEventListener("pointerleave", onPointerLeave);
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  window.addEventListener("blur", pause);
  document.addEventListener("visibilitychange", onHidden);
  resize();
  sizes.observe(canvas);
  visibility.observe(canvas);
  loadGoat().then(
    (sprite) => {
      scene.goat = sprite;
      wake();
    },
    () => {},
  );

  return {
    start,
    pause,
    resume,
    leave,
    destroy: () => {
      cancelAnimationFrame(frame);
      frame = 0;
      isVisible = false;
      sizes.disconnect();
      visibility.disconnect();
      surface.removeEventListener("pointerdown", onPointerDown);
      surface.removeEventListener("pointermove", onPointerMove);
      surface.removeEventListener("pointerup", onPointerEnd);
      surface.removeEventListener("pointercancel", onPointerEnd);
      surface.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", pause);
      document.removeEventListener("visibilitychange", onHidden);
    },
  };
}
