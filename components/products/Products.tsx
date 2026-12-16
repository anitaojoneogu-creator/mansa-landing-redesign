import { products } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import styles from "./Products.module.css";

export function Products() {
  return (
    <section id="products" className={styles.section} aria-labelledby="products-title">
      <div className="container">
        <SectionHeader
          id="products-title"
          eyebrow="Products"
          title="Everything you need to think, create and work without language barriers."
          align="split"
        >
          <p>One AI platform for chatting, automating, translating, transcribing and generating speech across African languages.</p>
        </SectionHeader>

        <ul role="list" className={`${styles.grid} reveal`}>
          {products.map((product) => (
            <li key={product.name} className={styles.item}>
              <div className={styles.cell}>
                <Icon name={product.icon} className={styles.icon} />
                <h3 className={styles.name}>
                  <a href={product.href} className={styles.link}>
                    {product.name}
                  </a>
                </h3>
                <p className={styles.summary}>{product.summary}</p>
                <Icon name="arrow" className={styles.arrow} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
