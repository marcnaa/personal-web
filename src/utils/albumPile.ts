import { Bodies, Body, Composite, Constraint, Engine, Sleeping, type Vector } from "matter-js";

const STEP = 1000 / 60;
const WALL = 200;
/** Fast enough to throw a record across, not enough for it to go through a wall. */
const TOP_SPEED = 38;
/** Squares settle flat, which looks tidy. Each record is drawn a few degrees askew from its body. */
const ASKEW = [5, -7, 4, -5, 7, -4, 6, -6].map((degrees) => (degrees * Math.PI) / 180);
/** Room on the floor and the sides for the corners that stick out of the bodies. */
const GAP = 0.05;

/** Records that fall, pile up and can be thrown. It moves the elements, which must be `size` wide squares. */
export function createAlbumPile(stage: HTMLElement, items: HTMLElement[]) {
  const engine = Engine.create({ enableSleeping: true, positionIterations: 10, velocityIterations: 8 });
  const { world } = engine;
  const size = items[0].offsetWidth;
  const width = stage.clientWidth;
  const height = stage.clientHeight;
  const gap = size * GAP;
  // Records thrown up leave the stage and come back.
  const ceiling = -height;
  const sideHeight = height * 4;

  const bodies = items.map(() =>
    Bodies.rectangle(0, 0, size, size, {
      chamfer: { radius: 6 },
      friction: 0.5,
      frictionAir: 0.012,
      restitution: 0.22,
      sleepThreshold: 45,
    }),
  );
  const fixed = { isStatic: true, friction: 0.8 };
  Composite.add(world, [
    Bodies.rectangle(width / 2, height - gap + WALL / 2, width * 3, WALL, fixed),
    Bodies.rectangle(gap - WALL / 2, height - sideHeight / 2, WALL, sideHeight, fixed),
    Bodies.rectangle(width - gap + WALL / 2, height - sideHeight / 2, WALL, sideHeight, fixed),
    ...bodies,
  ]);

  let frame = 0;
  let last = 0;
  let owed = 0;
  let grip: { body: Body; constraint: Constraint } | null = null;

  const render = () => {
    bodies.forEach(({ position, angle }, index) => {
      items[index].style.transform =
        `translate(${position.x - size / 2}px, ${position.y - size / 2}px) rotate(${angle + ASKEW[index % ASKEW.length]}rad)`;
    });
  };

  const step = () => {
    Engine.update(engine, STEP);
    for (const body of bodies) {
      if (body.speed > TOP_SPEED) {
        Body.setVelocity(body, {
          x: (body.velocity.x / body.speed) * TOP_SPEED,
          y: (body.velocity.y / body.speed) * TOP_SPEED,
        });
      }
    }
  };

  const tick = (now: number) => {
    owed = Math.min(owed + now - last, STEP * 3);
    last = now;
    for (; owed >= STEP; owed -= STEP) {
      step();
    }
    render();
    frame = grip || bodies.some((body) => !body.isSleeping) ? requestAnimationFrame(tick) : 0;
  };

  const wake = () => {
    bodies.forEach((body) => Sleeping.set(body, false));
    if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };

  const release = () => {
    if (grip) {
      Composite.remove(world, grip.constraint);
      grip = null;
    }
  };

  return {
    /** Drops every record from above. `settled` skips the fall. */
    drop(settled = false) {
      release();
      // They fall one after another onto the middle, so that they land on each other.
      const spread = Math.max(0, Math.min(width - size * 1.2, size * 4.2));
      const start = Math.random();
      const order = bodies.map((_, index) => index).sort(() => Math.random() - 0.5);
      order.forEach((bodyIndex, turn) => {
        const body = bodies[bodyIndex];
        Sleeping.set(body, false);
        Body.setPosition(body, {
          // Steps of the golden ratio land all over the pile, where pure chance builds towers.
          x: width / 2 + (((start + turn * 0.618) % 1) - 0.5) * spread,
          y: -size * (0.8 + turn * 1.15),
        });
        Body.setAngle(body, (Math.random() - 0.5) * 1.1);
        Body.setVelocity(body, { x: (Math.random() - 0.5) * 5, y: 4 });
        Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.08);
      });

      if (settled) {
        for (let i = 0; i < 600; i++) {
          step();
        }
        render();
        return;
      }
      wake();
    },
    grab(index: number, point: Vector) {
      release();
      const body = bodies[index];
      const constraint = Constraint.create({
        pointA: { ...point },
        bodyB: body,
        // Where the finger holds it, so that it swings from there.
        pointB: { x: point.x - body.position.x, y: point.y - body.position.y },
        length: 0,
        stiffness: 0.16,
        damping: 0.12,
      });
      Composite.add(world, constraint);
      grip = { body, constraint };
      wake();
    },
    move(point: Vector) {
      if (grip) {
        grip.constraint.pointA = { x: Math.min(width, Math.max(0, point.x)), y: Math.max(ceiling, Math.min(height, point.y)) };
      }
    },
    release,
    destroy() {
      cancelAnimationFrame(frame);
      release();
      Composite.clear(world, false);
      Engine.clear(engine);
    },
  };
}

export type AlbumPile = ReturnType<typeof createAlbumPile>;
