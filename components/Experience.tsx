import { education, jobs } from "@/content";

import styles from "./Experience.module.css";

export function Experience() {
  return (
    <section className={`section ${styles.experience}`} id="experience" aria-labelledby="experience-title">
      <div className="wrap">
        <h2 id="experience-title">Experience</h2>
        {jobs.map((job) => (
          <article key={job.company} className={styles.job}>
            <div>
              <h3>{job.company}</h3>
              <p className={styles.role}>{job.role}</p>
              <p className={styles.dates}>{job.dates}</p>
            </div>
            <p className={styles.summary}>{job.summary}</p>
          </article>
        ))}
        <div className={styles.job}>
          <div>
            <h3>Education</h3>
            <p className={styles.dates}>{education.dates}</p>
          </div>
          <p className={styles.summary}>
            {education.subject}, {education.school}
          </p>
        </div>
      </div>
    </section>
  );
}
