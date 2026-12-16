import { links, useCases } from "@/content/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { UseCaseTabs } from "./UseCaseTabs";
import styles from "./UseCases.module.css";

export function UseCases() {
  return (
    <section className={styles.section} aria-labelledby="use-cases-title">
      <div className="container">
        <SectionHeader id="use-cases-title" eyebrow="Use cases" title="What you can do with Mansa." align="split">
          <p>
            From customer support to the classroom, teams use Mansa where language has been the barrier.{" "}
            <a href={links.useCases} className={styles.more}>
              See all use cases
            </a>
          </p>
        </SectionHeader>
        <UseCaseTabs items={useCases} />
      </div>
    </section>
  );
}
