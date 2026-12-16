import type { ReactNode } from "react";
import styles from "./SectionHeader.module.css";

export function SectionHeader({
  id,
  eyebrow,
  title,
  children,
  align = "start",
}: {
  /** Used as the id of the <h2>, so the section can be labelled by it. */
  id: string;
  eyebrow: string;
  title: string;
  children?: ReactNode;
  align?: "start" | "split";
}) {
  return (
    <div className={styles.frame}>
      <header className={`${styles.header} ${styles[align]}`}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h2 id={id} className={styles.title}>
          {title}
        </h2>
        {children ? <div className={styles.body}>{children}</div> : null}
      </header>
    </div>
  );
}
