import { projects, trading } from "@/content";

import { Carousel } from "./Carousel";
import styles from "./Trading.module.css";

export function Trading() {
  return (
    <section className={styles.trading} aria-labelledby="trading-title">
      <div className={`wrap ${styles.intro}`}>
        <h2 id="trading-title">{trading.title}</h2>
        <p>{trading.intro}</p>
      </div>
      <Carousel projects={projects} label={trading.title} />
    </section>
  );
}
