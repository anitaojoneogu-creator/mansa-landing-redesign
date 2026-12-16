import { hero, languages } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { DeviceShot } from "@/components/ui/DeviceShot";
import { LanguageRibbon } from "./LanguageRibbon";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={`${styles.eyebrow} ${styles.enter}`}>{hero.eyebrow}</p>
          <h1 id="hero-title" className={styles.title}>
            {hero.title}
          </h1>
          <p className={`${styles.lede} ${styles.enter}`}>{hero.lede}</p>
          <div className={`${styles.ctas} ${styles.enter}`}>
            <ButtonLink href={hero.primary.href} arrow>
              {hero.primary.label}
            </ButtonLink>
            <ButtonLink href={hero.secondary.href} variant="secondary">
              {hero.secondary.label}
            </ButtonLink>
          </div>
        </div>

        <div className={`${styles.visual} ${styles.enter}`}>
          <DeviceShot {...hero.screenshot} priority crop={0.62} className={styles.device} />
        </div>
      </div>

      <LanguageRibbon languages={languages} />
    </section>
  );
}
