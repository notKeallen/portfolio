"use client";

import { useRef } from "react";

import { casinos } from "@/content";
import { useArrival, wantsCalm } from "@/lib/motion";

import styles from "./Casinos.module.css";
import { Facts } from "./Facts";

const { title, intro, sites, work } = casinos;

/** Every reel repeats the same names, so a spin by a multiple of their number ends where it started. */
const rowsToSpin = (reel: number) => sites.length * (3 + reel);

function spin(strip: Element, rows: number, milliseconds: number) {
  if (wantsCalm() || strip.getAnimations().length > 0) return;
  strip.animate([{ transform: `translateY(calc(var(--row) * -${rows}))` }, { transform: "none" }], {
    duration: milliseconds,
    easing: "cubic-bezier(0.16, 0.86, 0.32, 1.035)",
  });
}

export function Casinos() {
  const reels = useRef<HTMLUListElement>(null);

  useArrival(reels, () => {
    reels.current
      ?.querySelectorAll(`.${styles.strip}`)
      .forEach((strip, reel) => spin(strip, rowsToSpin(reel), 1500 + reel * 450));
  });

  return (
    <section className={styles.casinos} aria-labelledby="casinos-title">
      <div className="wrap">
        <div className={styles.intro}>
          <h2 id="casinos-title">{title}</h2>
          <p>{intro}</p>
        </div>
        <div className={styles.machine}>
          <ul className={styles.reels} ref={reels}>
            {sites.map((site, reel) => (
              <li key={site.url}>
                <a
                  href={site.url}
                  onPointerEnter={(event) => {
                    const strip = event.currentTarget.querySelector(`.${styles.strip}`);
                    if (strip) spin(strip, sites.length, 700);
                  }}
                >
                  <span className="unseen">{site.name.join(" ")}, </span>
                  <span className={styles.window} aria-hidden="true">
                    <span className={styles.strip}>
                      {Array.from({ length: rowsToSpin(reel) + 3 }, (_, row) => {
                        // Row 1 is the one that stays in the window.
                        const { name } = sites[(reel + row + sites.length - 1) % sites.length];
                        return (
                          <span key={row}>
                            {name[0]}
                            <br />
                            {name[1]}
                          </span>
                        );
                      })}
                    </span>
                  </span>
                  <span className={styles.address}>{new URL(site.url).host}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <Facts items={work} columns={4} />
      </div>
    </section>
  );
}
