/**
 * A tiny damped-spring integrator. Each body is a 1-D spring (an angle, an
 * offset) pulled back to rest. The loop only runs while something is moving,
 * so a page at rest costs nothing.
 */
export type Body = { x: number; v: number; k: number; c: number; target: number };

export function body(x = 0, k = 120, c = 9): Body {
  return { x, v: 0, k, c, target: 0 };
}

const STEP = 1 / 120;

/** Advance a body by dt seconds with fixed sub-steps (stable at any frame rate). */
export function step(b: Body, dt: number) {
  let t = Math.min(dt, 0.05);
  while (t > 0) {
    const h = Math.min(STEP, t);
    const a = -b.k * (b.x - b.target) - b.c * b.v;
    b.v += a * h;
    b.x += b.v * h;
    t -= h;
  }
}

export const atRest = (b: Body, eps = 0.01) => Math.abs(b.x - b.target) < eps && Math.abs(b.v) < eps;

/** Runs `tick` each frame while it returns true; restarts on `wake()`. */
export function loop(tick: (dt: number) => boolean) {
  let raf = 0;
  let last = 0;
  let running = false;
  const frame = (t: number) => {
    const dt = last ? (t - last) / 1000 : 1 / 60;
    last = t;
    if (tick(dt)) raf = requestAnimationFrame(frame);
    else {
      running = false;
      last = 0;
    }
  };
  return {
    wake() {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(frame);
    },
    stop() {
      cancelAnimationFrame(raf);
      running = false;
      last = 0;
    },
  };
}
