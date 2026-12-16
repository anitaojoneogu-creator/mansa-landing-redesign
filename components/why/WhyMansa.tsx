import { stats, why } from "@/content/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import styles from "./WhyMansa.module.css";

export function WhyMansa() {
  return (
    <section className={styles.section} aria-labelledby="why-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.intro}>
          <SectionHeader id="why-title" eyebrow={why.eyebrow} title={why.title}>
            <p>{why.body}</p>
          </SectionHeader>

          <dl className={styles.stats}>
            {stats.map((stat) => (
              <div
                key={stat.label}
                className={styles.stat}
                // Flag for launch review: figure has no published source yet.
                data-needs-source={stat.needsSource || undefined}
              >
                <dt className={styles.statLabel}>{stat.label}</dt>
                <dd className={styles.statValue}>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ol role="list" className={`${styles.principles} reveal`}>
          {why.principles.map((principle, index) => (
            <li key={principle.title} className={styles.principle}>
              <span className={styles.index} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className={styles.principleTitle}>{principle.title}</h3>
              <p className={styles.principleBody}>{principle.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
