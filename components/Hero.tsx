import { hero, person } from "@/content";

import styles from "./Hero.module.css";
import { Market } from "./Market";

const sections = ["Projects", "Experience", "About", "Contact"];

/** Words with a hyphen, such as "real-time", stay on one line. */
const title = hero.title.split(/(\S+-\S+)/).map((part, index) =>
  index % 2 ? (
    <span key={index} className={styles.word}>
      {part}
    </span>
  ) : (
    part
  ),
);

export function Hero() {
  return (
    <header className={styles.hero} id="top">
      <div className={`wrap ${styles.bar}`}>
        <a className={styles.name} href="#top">
          {person.name}
        </a>
        <nav className={styles.nav} aria-label="Sections">
          {sections.map((section) => (
            <a key={section} href={`#${section.toLowerCase()}`}>
              {section}
            </a>
          ))}
        </nav>
      </div>
      <div className={`wrap ${styles.body}`}>
        <div className={styles.text}>
          <h1>{title}</h1>
          <p className={styles.intro}>{hero.intro}</p>
          <div className={styles.actions}>
            <a className="button button-solid" href="#projects">
              See the projects
            </a>
            <a className="button button-line" href={person.github}>
              GitHub
            </a>
            <a className="button button-line" href={person.linkedin}>
              LinkedIn
            </a>
          </div>
        </div>
        <Market />
      </div>
    </header>
  );
}
