import { agent } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { DeviceShot } from "@/components/ui/DeviceShot";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import styles from "./AgentSpotlight.module.css";

export function AgentSpotlight() {
  return (
    <section id="agent" className={styles.section} aria-labelledby="agent-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <SectionHeader id="agent-title" eyebrow={agent.eyebrow} title={agent.title}>
            <p>{agent.body}</p>
          </SectionHeader>

          <ul role="list" className={styles.capabilities}>
            {agent.capabilities.map((capability) => (
              <li key={capability} className={styles.capability}>
                <Icon name="check" className={styles.check} />
                {capability}
              </li>
            ))}
          </ul>

          <ButtonLink href={agent.cta.href} variant="secondary" arrow>
            {agent.cta.label}
          </ButtonLink>
        </div>

        <div className={`${styles.stage} reveal`}>
          <DeviceShot {...agent.screenshot} crop={0.78} className={styles.device} />
        </div>
      </div>
    </section>
  );
}
