import type { Fact } from "@/content";

import styles from "./Facts.module.css";

export function Facts({ items, columns }: { items: Fact[]; columns: 2 | 4 }) {
  return (
    <ul className={styles.facts} data-columns={columns}>
      {items.map(({ name, text }) => (
        <li key={name}>
          <h3>{name}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  );
}
