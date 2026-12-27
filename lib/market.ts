/**
 * The toy market in the hero: one price, in cents, that wanders around a slowly moving target.
 * The line is a chain of straight moves. A trade cuts the current move short, starts a steep one,
 * and leaves some pressure on the target that fades with time.
 */

export type Side = "yes" | "no";

type Tick = { at: number; price: number };

export type Market = {
  /** Market time in milliseconds. It stands still while the market is paused. */
  clock: number;
  /** The finished corners of the line, oldest first. */
  ticks: Tick[];
  /** The move the price is making right now. */
  move: { from: number; to: number; start: number; length: number };
  pressure: number;
  /** The visitor's last trade, so the chart can mark it. */
  trade: Tick | null;
};

const TICK = 620;
const WINDOW = 90 * TICK;
const HOME = 60;
const FLOOR = 4;
const CEILING = 96;

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

/** A small seeded generator: the server and the browser must draw the same first line. */
export function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let mix = Math.imul(state ^ (state >>> 15), 1 | state);
    mix = (mix + Math.imul(mix ^ (mix >>> 7), 61 | mix)) ^ mix;
    return ((mix ^ (mix >>> 14)) >>> 0) / 4294967296;
  };
}

export function openMarket(): Market {
  const shape = [17, 25, 20, 33, 29, 44, 38, 36, 52, 47, 60, 55, 62];
  const random = seeded(2609);
  const count = WINDOW / TICK + 1;
  const ticks = Array.from({ length: count + 1 }, (_, index) => {
    const position = (index / count) * (shape.length - 1);
    const left = Math.min(Math.floor(position), shape.length - 2);
    const base = shape[left] + (shape[left + 1] - shape[left]) * (position - left);
    return { at: (index - count) * TICK, price: base + (random() - 0.5) * 4.5 };
  });
  const last = ticks[ticks.length - 1].price;
  return { clock: 0, ticks, move: { from: last, to: last, start: 0, length: TICK }, pressure: 0, trade: null };
}

export function priceNow({ clock, move }: Market) {
  return move.from + (move.to - move.from) * clamp((clock - move.start) / move.length, 0, 1);
}

function wander(market: Market) {
  const target = HOME + 11 * Math.sin(market.clock / 8500) + market.pressure;
  market.pressure *= 0.985;
  const price = market.move.to + (target - market.move.to) * 0.08 + (Math.random() - 0.5) * 5;
  return clamp(price, FLOOR, CEILING);
}

export function advance(market: Market, milliseconds: number) {
  market.clock += milliseconds;
  while (market.clock >= market.move.start + market.move.length) {
    const start = market.move.start + market.move.length;
    market.ticks.push({ at: start, price: market.move.to });
    market.move = { from: market.move.to, to: wander(market), start, length: TICK };
  }
  while (market.ticks[1].at < market.clock - WINDOW) market.ticks.shift();
}

export function placeOrder(market: Market, side: Side) {
  const direction = side === "yes" ? 1 : -1;
  const price = priceNow(market);
  market.trade = { at: market.clock, price };
  market.ticks.push(market.trade);
  market.pressure = clamp(market.pressure + direction * 10, -40, 32);
  market.move = {
    from: price,
    to: clamp(price + direction * 8, FLOOR, CEILING),
    start: market.clock,
    length: 170,
  };
}

/** How far across the chart a moment is: 0 is the left edge, 100 is now. */
export const across = (market: Market, at: number) => 100 - ((market.clock - at) / WINDOW) * 100;

/** The line as an SVG path in a 100 by 100 box, plus the same shape closed along the bottom. */
export function chartPaths(market: Market) {
  const line = market.ticks
    .map(({ at, price }) => `${across(market, at).toFixed(2)} ${(100 - price).toFixed(2)}`)
    .concat(`100 ${(100 - priceNow(market)).toFixed(2)}`)
    .join("L");
  const left = across(market, market.ticks[0].at).toFixed(2);
  return { line: `M${line}`, area: `M${line}V100H${left}Z` };
}
