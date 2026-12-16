import { developers } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CopyButton } from "./CopyButton";
import { highlightShell } from "./highlight";
import styles from "./Developers.module.css";

export function Developers() {
  return (
    <section id="developers" className={styles.section} aria-labelledby="developers-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <SectionHeader id="developers-title" eyebrow={developers.eyebrow} title={developers.title}>
            <p>{developers.body}</p>
          </SectionHeader>

          <div className={styles.ctas}>
            <ButtonLink href={developers.primary.href} arrow>
              {developers.primary.label}
            </ButtonLink>
            <ButtonLink href={developers.secondary.href} variant="secondary">
              {developers.secondary.label}
            </ButtonLink>
          </div>
        </div>

        <div className={`${styles.code} reveal`}>
          <div className={styles.codeBar}>
            <span className={styles.method}>
              <span className={styles.verb}>POST</span> /v1/chat
            </span>
            <CopyButton text={developers.snippet} />
          </div>
          <pre className={styles.pre} tabIndex={0} role="region" aria-label="Example API request">
            <code>{highlightShell(developers.snippet)}</code>
          </pre>
        </div>

        <ul role="list" className={styles.endpoints} aria-label="API reference">
          {developers.endpoints.map((endpoint) => (
            <li key={endpoint.name}>
              <a href={endpoint.href} className={styles.endpoint} rel="noopener">
                <span className={styles.endpointName}>
                  {endpoint.name}
                  <Icon name="external" className={styles.external} />
                </span>
                <span className={styles.endpointDetail}>{endpoint.detail}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
