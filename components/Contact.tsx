import { contact, person } from "@/content";
import { chartPaths, openMarket } from "@/lib/market";

import styles from "./Contact.module.css";

const skyline = chartPaths(openMarket()).area;

const links = [
  { label: "Email", text: person.email, url: `mailto:${person.email}` },
  { label: "LinkedIn", text: "nemanja-maslakovic", url: person.linkedin },
  { label: "GitHub", text: "notKeallen", url: person.github },
  { label: "CV", text: "Open the PDF", url: person.cv },
];

export function Contact() {
  return (
    <footer id="contact">
      <svg className={styles.skyline} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d={skyline} />
      </svg>
      <div className={styles.field}>
        <div className={`wrap ${styles.grid}`}>
          <div>
            <h2>{contact.title}</h2>
            <p className={styles.text}>{contact.text}</p>
          </div>
          <ul className={styles.links}>
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.url}>
                  <span>{link.label}</span>
                  <strong>{link.text}</strong>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className={`wrap ${styles.end}`}>
          <p>
            {person.name}, {person.city}, {person.country}
          </p>
          <a href="#top">Back to the top</a>
        </div>
      </div>
    </footer>
  );
}
