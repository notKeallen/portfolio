"use client";

import { type CSSProperties, useEffect, useRef, useState, useSyncExternalStore } from "react";

import { person } from "@/content";
import {
  across,
  advance,
  chartPaths,
  type Market as MarketState,
  openMarket,
  placeOrder,
  priceNow,
  type Side,
} from "@/lib/market";

import styles from "./Market.module.css";

const opening = openMarket();
const openingPaths = chartPaths(opening);
const openingStyle = { "--price": priceNow(opening).toFixed(2) } as CSSProperties;

const lessMotion = "(prefers-reduced-motion: reduce)";

function watchMotion(onChange: () => void) {
  const query = window.matchMedia(lessMotion);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** Writes the market straight to the DOM: it changes on every frame, too often for React state. */
function draw(chart: HTMLElement, market: MarketState) {
  const { line, area } = chartPaths(market);
  chart.querySelector(`.${styles.line}`)?.setAttribute("d", line);
  chart.querySelector(`.${styles.area}`)?.setAttribute("d", area);
  chart.style.setProperty("--price", priceNow(market).toFixed(2));
  if (market.trade) {
    chart.style.setProperty("--trade-at", across(market, market.trade.at).toFixed(2));
    chart.style.setProperty("--trade-price", market.trade.price.toFixed(2));
  }
}

export function Market() {
  const chart = useRef<HTMLDivElement>(null);
  const market = useRef<MarketState>(null);
  const [price, setPrice] = useState(() => Math.round(priceNow(opening)));
  const [order, setOrder] = useState<{ side: Side; price: number } | null>(null);

  const calm = useSyncExternalStore(
    watchMotion,
    () => window.matchMedia(lessMotion).matches,
    () => false,
  );
  const [choice, setChoice] = useState<boolean | null>(null);
  const running = choice ?? !calm;

  useEffect(() => {
    const element = chart.current;
    if (!element || !running) return;
    const state = (market.current ??= openMarket());
    let frame = 0;
    let last = 0;

    const step = (now: number) => {
      advance(state, last ? Math.min(now - last, 100) : 0);
      last = now;
      draw(element, state);
      setPrice(Math.round(priceNow(state)));
      frame = requestAnimationFrame(step);
    };

    // The market only runs while it is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(step);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [running]);

  function buy(side: Side) {
    const state = (market.current ??= openMarket());
    placeOrder(state, side);
    setOrder({ side, price: side === "yes" ? price : 100 - price });
    if (!running && chart.current) {
      // Nothing is moving, so show the result of the trade in one step.
      advance(state, 2400);
      draw(chart.current, state);
      setPrice(Math.round(priceNow(state)));
    }
  }

  return (
    <>
      <div className={styles.chart} ref={chart} style={openingStyle} aria-hidden="true">
        <div className={styles.past}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            <path className={styles.area} d={openingPaths.area} />
            <path className={styles.line} d={openingPaths.line} />
          </svg>
          {order && (
            <span className={styles.trade} data-side={order.side}>
              {order.side === "yes" ? "Yes" : "No"} {order.price}¢
            </span>
          )}
        </div>
        <div className={styles.ahead} />
        <div className={styles.now} />
      </div>

      <section className={styles.stand} aria-labelledby="market">
        <div className={styles.ticket}>
          <div className={styles.head}>
            <h2 id="market">Will you get in touch?</h2>
            <button
              type="button"
              className={styles.pause}
              onClick={() => setChoice(!running)}
              aria-label={running ? "Pause the market" : "Start the market"}
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                {running ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M5 2.5 13 8l-8 5.5z" />}
              </svg>
            </button>
          </div>
          <p className={styles.chance}>
            <strong>{price}%</strong> chance
          </p>
          <div className={styles.sides}>
            <button type="button" className={styles.yes} onClick={() => buy("yes")}>
              Yes <span>{price}¢</span>
            </button>
            <button type="button" className={styles.no} onClick={() => buy("no")}>
              No <span>{100 - price}¢</span>
            </button>
          </div>
          <p className={styles.note} role="status">
            {!order && "A toy market, like the ones I build. No money changes hands."}
            {order?.side === "yes" && (
              <>
                You bought Yes at {order.price}¢. Settle it by <a href={`mailto:${person.email}`}>email</a> or on{" "}
                <a href={person.linkedin}>LinkedIn</a>.
              </>
            )}
            {order?.side === "no" && (
              <>
                You bought No at {order.price}¢. <a href="#projects">The projects</a> might change your mind.
              </>
            )}
          </p>
        </div>
      </section>
    </>
  );
}
