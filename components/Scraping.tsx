"use client";

import { type CSSProperties, useRef, useState } from "react";

import { scraping } from "@/content";
import { useArrival } from "@/lib/motion";

import { Facts } from "./Facts";
import styles from "./Scraping.module.css";

const { title, intro, work, example } = scraping;

const inRow = (row: number) => ({ "--row": row }) as CSSProperties;

export function Scraping() {
  const sheet = useRef<HTMLDivElement>(null);
  const [reading, setReading] = useState(false);
  useArrival(sheet, () => setReading(true));

  return (
    <section className={styles.scraping} aria-labelledby="scraping-title">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.text}>
          <h2 id="scraping-title">{title}</h2>
          <p>{intro}</p>
        </div>
        <div className={styles.sheet} ref={sheet} data-reading={reading || undefined} aria-hidden="true">
          <div className={styles.page}>
            <p>{example.address}</p>
            <ul>
              {example.products.map((product, row) => (
                <li key={product.name} style={inRow(row)}>
                  <svg viewBox="0 0 24 24">
                    <path d={product.icon} />
                  </svg>
                  <b>{product.name}</b>
                  <span>{product.price}</span>
                </li>
              ))}
            </ul>
          </div>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">name</th>
                <th scope="col">price</th>
                <th scope="col">stock</th>
              </tr>
            </thead>
            <tbody>
              {example.products.map((product, row) => (
                <tr key={product.name} style={inRow(row)}>
                  <td>{product.name}</td>
                  <td>{product.price}</td>
                  <td>{product.stock}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <span className={styles.scan} />
        </div>
        <div className={styles.work}>
          <Facts items={work} columns={2} />
        </div>
      </div>
    </section>
  );
}
