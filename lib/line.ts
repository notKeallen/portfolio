/**
 * The price line under the carousel. It is a closed loop, so it can run past in both directions
 * without an end. Positions are the same as in the ring: one project is one step.
 */

import { seeded } from "./market";

/** The hills and valleys of one round, in percent of the height, three to a step. */
const SHAPE = [70, 44, 58, 26, 40, 14, 36, 62, 50, 84, 66, 90];
const CORNERS = 27;

const random = seeded(2609);
const part = CORNERS / 3;

const loop = SHAPE.flatMap((price, index) => {
  const next = SHAPE[(index + 1) % SHAPE.length];
  return Array.from({ length: part }, (_, corner) => {
    const noise = corner === 0 ? 0 : (random() - 0.5) * 22;
    return price + ((next - price) * corner) / part + noise;
  });
});

export function priceAt(position: number) {
  const place = (((position * CORNERS) % loop.length) + loop.length) % loop.length;
  const left = Math.floor(place);
  const from = loop[left % loop.length];
  const to = loop[(left + 1) % loop.length];
  return from + (to - from) * (place - left);
}

/** The line between two positions, as an SVG path that fills a 100 by 100 box. */
export function linePath(from: number, to: number) {
  const corners = [from];
  for (let corner = Math.floor(from * CORNERS) + 1; corner < to * CORNERS; corner += 1) corners.push(corner / CORNERS);
  corners.push(to);
  const points = corners.map((position) => {
    const x = ((position - from) / (to - from)) * 100;
    return `${x.toFixed(2)} ${(100 - priceAt(position)).toFixed(2)}`;
  });
  return `M${points.join("L")}`;
}
