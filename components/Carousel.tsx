"use client";

import { getImageProps } from "next/image";
import {
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  useEffect,
  useRef,
  useState,
} from "react";

import type { Project } from "@/content";
import { linePath, priceAt } from "@/lib/line";
import { wantsCalm } from "@/lib/motion";
import { createRing, distance, inFront, type Ring } from "@/lib/ring";

import styles from "./Carousel.module.css";

/** How far the front screen travels for one project, in screen widths. Follows from --radius and --turn in the CSS. */
const STEP = 1.044;

/** The wide screenshot, or the phone one on a small screen, where the wide one would be unreadable. */
function Screenshot({ project }: { project: Project }) {
  const { alt } = project;
  // Loaded early but last in line: a screen that turns in from the side should never be empty.
  const shared = { alt, quality: 88, loading: "eager", fetchPriority: "low" } as const;
  const { props: wide } = getImageProps({ ...shared, src: project.wide, sizes: "(max-width: 1600px) 56vw, 880px" });
  const { props: phone } = getImageProps({ ...shared, src: project.phone, sizes: "78vw" });

  return (
    <picture>
      <source
        media="(max-width: 600px)"
        srcSet={phone.srcSet}
        sizes={phone.sizes}
        width={phone.width}
        height={phone.height}
      />
      <img {...wide} alt={alt} draggable={false} />
    </picture>
  );
}

function Arrow({ back }: { back?: boolean }) {
  return (
    <svg className={styles.arrow} viewBox="0 0 20 20" aria-hidden="true">
      <path d={back ? "M17 10H3.5M9 4.5 3.5 10 9 15.5" : "M3 10h13.5M11 4.5l5.5 5.5-5.5 5.5"} />
    </svg>
  );
}

export function Carousel({ projects, label }: { projects: Project[]; label: string }) {
  const count = projects.length;
  const stage = useRef<HTMLDivElement>(null);
  const ring = useRef<Ring>(null);
  const hand = useRef({ down: false, x: 0, moved: false, step: 1 });
  const [front, setFront] = useState(0);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const screens = [...element.querySelectorAll("li")];
    const area = element.querySelector(`.${styles.area}`);
    const past = element.querySelector(`.${styles.past} path`);
    const ahead = element.querySelector(`.${styles.ahead} path`);
    let reach = 1;

    // Straight to the DOM: this runs on every frame of the motion, too often for React state.
    const move = (position: number) => {
      screens.forEach((screen, index) => screen.style.setProperty("--away", distance(index, position, count).toFixed(4)));
      element.style.setProperty("--price", priceAt(position).toFixed(2));
      area?.setAttribute("d", `${linePath(position - reach, position + reach)}V100H0Z`);
      past?.setAttribute("d", linePath(position - reach, position));
      ahead?.setAttribute("d", linePath(position, position + reach));
    };

    const motion = createRing({ move, aim: (target) => setFront(inFront(target, count)) });
    ring.current = motion;

    const size = new ResizeObserver(() => {
      hand.current.step = screens[0].offsetWidth * STEP;
      reach = element.clientWidth / 2 / hand.current.step;
      motion.redraw();
    });
    size.observe(element);

    // Two fingers sideways on a trackpad. Up and down stays with the page.
    let idle = 0;
    const wheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      window.clearTimeout(idle);
      idle = window.setTimeout(() => motion.release(wantsCalm()), 110);
      motion.grab();
      motion.drag(event.deltaX / hand.current.step);
    };
    element.addEventListener("wheel", wheel, { passive: false });

    return () => {
      window.clearTimeout(idle);
      element.removeEventListener("wheel", wheel);
      size.disconnect();
      motion.stop();
    };
  }, [count]);

  const turn = (by: number) => ring.current?.turn(by, wantsCalm());

  // Only the first finger turns the ring. A second one is there to zoom.
  function press(event: PointerEvent) {
    if (event.button !== 0 || !event.isPrimary) return;
    hand.current.down = true;
    hand.current.moved = false;
    hand.current.x = event.clientX;
  }

  function pull(event: PointerEvent) {
    const { down, moved, x, step } = hand.current;
    if (!down || !event.isPrimary) return;
    if (!moved) {
      // A few pixels are still a click.
      if (Math.abs(event.clientX - x) < 6) return;
      hand.current.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      ring.current?.grab();
    }
    ring.current?.drag((x - event.clientX) / step);
    hand.current.x = event.clientX;
  }

  function letGo(event: PointerEvent) {
    if (!event.isPrimary) return;
    hand.current.down = false;
    ring.current?.release(wantsCalm());
    // The click that ends a drag comes right after this, and should still know about it.
    window.setTimeout(() => {
      hand.current.moved = false;
    });
  }

  /** The front screen opens its screenshot; a screen on the side comes to the front. */
  function click(event: MouseEvent, index: number) {
    if (index === front && !hand.current.moved) return;
    event.preventDefault();
    if (!hand.current.moved) turn(distance(index, front, count));
  }

  function keys(event: KeyboardEvent) {
    if (event.key === "ArrowLeft") turn(-1);
    if (event.key === "ArrowRight") turn(1);
  }

  const before = projects[(front + count - 1) % count].name;
  const after = projects[(front + 1) % count].name;

  return (
    <div className={styles.carousel} role="group" aria-roledescription="carousel" aria-label={label} onKeyDown={keys}>
      <div
        className={styles.stage}
        ref={stage}
        style={{ "--half": count / 2, "--price": priceAt(0).toFixed(2) } as CSSProperties}
        onPointerDown={press}
        onPointerMove={pull}
        onPointerUp={letGo}
        onPointerCancel={letGo}
      >
        <ul className={styles.ring}>
          {projects.map((project, index) => (
            <li
              key={project.name}
              className={styles.screen}
              style={{ "--away": distance(index, 0, count) } as CSSProperties}
              aria-hidden={index !== front}
            >
              <a
                href={project.wide.src}
                target="_blank"
                title={index === front ? "Open the screenshot at full size" : project.name}
                tabIndex={index === front ? undefined : -1}
                draggable={false}
                onClick={(event) => click(event, index)}
              >
                <Screenshot project={project} />
              </a>
            </li>
          ))}
        </ul>
        <div className={styles.line} aria-hidden="true">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            <path className={styles.area} d={`${linePath(-1, 1)}V100H0Z`} />
          </svg>
          <svg className={styles.past} viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d={linePath(-1, 0)} />
          </svg>
          <svg className={styles.ahead} viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d={linePath(0, 1)} />
          </svg>
          <span className={styles.now} />
        </div>
      </div>

      <div className={styles.floor}>
        <div className={`wrap ${styles.panel}`}>
          <div className={styles.turns}>
            <button type="button" className="button button-line" onClick={() => turn(-1)} aria-label={`Previous: ${before}`}>
              <Arrow back />
              <span>{before}</span>
            </button>
            <button type="button" className="button button-line" onClick={() => turn(1)} aria-label={`Next: ${after}`}>
              <span>{after}</span>
              <Arrow />
            </button>
          </div>
          <p className="unseen" role="status">
            {projects[front].name}, {front + 1} of {count}
          </p>
          {projects.map((project, index) => (
            <article key={project.name} className={styles.project} data-front={index === front || undefined}>
              <h3>{project.name}</h3>
              <div className={styles.columns}>
                <div>
                  <p className={styles.summary}>{project.summary}</p>
                  <p className={styles.stack}>{project.stack.join(", ")}</p>
                  <p className={styles.code}>
                    <span>On GitHub:</span>
                    {project.code.map((repo) => (
                      <a key={repo.url} href={repo.url}>
                        {repo.label}
                      </a>
                    ))}
                  </p>
                  <p className={styles.caption}>On the screen: {project.caption}</p>
                </div>
                <ul className={styles.points}>
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
