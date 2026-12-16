import { finalCta } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Meander } from "@/components/ui/Meander";
import styles from "./FinalCta.module.css";

export function FinalCta() {
  return (
    <section className={styles.section} aria-labelledby="final-cta-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <h2 id="final-cta-title" className={styles.title}>
            {finalCta.title}
          </h2>
          <div className={styles.actions}>
            <ButtonLink href={finalCta.primary.href} arrow>
              {finalCta.primary.label}
            </ButtonLink>
            <p className={styles.note}>{finalCta.note}</p>
          </div>
        </div>
        <Meander className={styles.mark} />
      </div>
    </section>
  );
}
