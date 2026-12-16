import { languages, languagesSection } from "@/content/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import styles from "./Languages.module.css";

export function Languages() {
  return (
    <section id="languages" className={styles.section} aria-labelledby="languages-title">
      <div className="container">
        <SectionHeader
          id="languages-title"
          eyebrow={languagesSection.eyebrow}
          title={languagesSection.title}
          align="split"
        >
          <p>{languagesSection.body}</p>
        </SectionHeader>

        <ul role="list" className={`${styles.grid} reveal`}>
          {languages.map((language) => (
            <li key={language.lang} className={styles.language}>
              <span lang={language.lang} dir={language.dir} className={styles.endonym}>
                {language.endonym}
              </span>
              <span className={styles.english}>
                {language.english}
                {language.script ? <span className={styles.script}> · {language.script} script</span> : null}
              </span>
            </li>
          ))}
          <li className={`${styles.language} ${styles.more}`}>
            <span className={styles.endonym}>74+</span>
            <span className={styles.english}>languages &amp; accents, and growing</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
