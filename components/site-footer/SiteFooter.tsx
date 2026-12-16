import { footer } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <Logo />
          <p className={styles.tagline}>{footer.tagline}</p>
        </div>

        {footer.groups.map((group) => (
          <nav key={group.title} aria-labelledby={`footer-${group.title.toLowerCase()}`} className={styles.group}>
            <h2 id={`footer-${group.title.toLowerCase()}`} className={styles.groupTitle}>
              {group.title}
            </h2>
            <ul role="list" className={styles.links}>
              {group.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={styles.link} {...(link.external ? { rel: "noopener" } : {})}>
                    {link.label}
                    {link.external ? (
                      <>
                        <Icon name="external" className={styles.external} />
                        <span className="visually-hidden"> (external site)</span>
                      </>
                    ) : null}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="container">
        <div className={styles.base}>
          <p>© {new Date().getFullYear()} Mansa by African Languages Lab.</p>
          <ul role="list" className={styles.legal}>
            {footer.legal.map((link) => (
              <li key={link.label}>
                <a href={link.href} className={styles.link}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
