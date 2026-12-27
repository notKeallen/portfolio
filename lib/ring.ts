/**
 * The motion of the carousel: a ring of items that turns left and right without an end.
 * The position is counted in items. At 0 the first one is in front, at 1 the second,
 * and in a ring of four, 4 brings the first one back.
 */

/** How hard the ring is pulled towards the item it is turning to. */
const PULL = 80;
/** Just enough resistance to stop there without swinging past it. */
const BRAKE = 2 * Math.sqrt(PULL);
/** A flick carries the ring on for this many seconds. */
const FLICK = 0.16;
/** Dragging the ring this far is enough to reach the next item. */
const ENOUGH = 0.12;

const wrap = (value: number, count: number) => ((value % count) + count) % count;

/** The item that is in front at a position. */
export const inFront = (position: number, count: number) => wrap(Math.round(position), count);

/** How far an item is from the front, the short way around: negative on the left, positive on the right. */
export const distance = (index: number, position: number, count: number) =>
  wrap(index - position + count / 2, count) - count / 2;

type Listeners = {
  /** Called for every step of the motion. */
  move: (position: number) => void;
  /** Called when the ring starts turning towards another position. */
  aim: (target: number) => void;
};

export type Ring = ReturnType<typeof createRing>;

export function createRing({ move, aim }: Listeners) {
  let position = 0;
  let target = 0;
  let speed = 0;
  let frame = 0;
  let last = 0;
  let held = false;
  let start = 0;

  /** Counts in slices of at most 8 ms, so a slow computer shows the same motion, only in fewer pictures. */
  function step(now: number) {
    for (let left = Math.min(now - last, 120); left > 0; left -= 8) {
      const time = Math.min(left, 8) / 1000;
      speed += (PULL * (target - position) - BRAKE * speed) * time;
      position += speed * time;
    }
    last = now;
    const arrived = Math.abs(target - position) < 0.0005 && Math.abs(speed) < 0.005;
    if (arrived) {
      position = target;
      speed = 0;
    }
    frame = arrived ? 0 : requestAnimationFrame(step);
    move(position);
  }

  function turnTo(next: number, atOnce: boolean) {
    target = next;
    aim(target);
    if (atOnce) {
      stop();
      position = target;
      move(position);
    } else if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(step);
    }
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    speed = 0;
  }

  return {
    stop,
    redraw: () => move(position),

    turn: (by: number, atOnce: boolean) => turnTo(target + by, atOnce),

    /** Takes hold of the ring. From here until `release` it follows the hand. */
    grab() {
      if (held) return;
      held = true;
      stop();
      start = Math.round(position);
      last = performance.now();
    },

    drag(by: number) {
      const now = performance.now();
      const latest = by / (Math.max(now - last, 1) / 1000);
      speed = speed * 0.4 + latest * 0.6;
      last = now;
      position += by;
      aim(position);
      move(position);
    },

    release(atOnce: boolean) {
      if (!held) return;
      held = false;
      // Holding still before letting go is not a flick.
      if (performance.now() - last > 80) speed = 0;
      const travelled = position + speed * FLICK - start;
      const items = Math.abs(travelled) < ENOUGH ? 0 : Math.max(1, Math.round(Math.abs(travelled)));
      turnTo(start + Math.sign(travelled) * items, atOnce);
    },
  };
}
