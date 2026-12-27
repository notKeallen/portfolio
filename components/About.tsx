import { about, stack } from "@/content";

import styles from "./About.module.css";

export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className={`wrap ${styles.grid}`}>
        <div>
          <h2 id="about-title">About me</h2>
          <div className={styles.text}>
            {about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <dl className={styles.stack}>
          {stack.map((group) => (
            <div key={group.name}>
              <dt>{group.name}</dt>
              <dd>{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
