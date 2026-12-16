import { links, primaryNav } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { MobileMenu } from "./MobileMenu";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#top" className={styles.home} aria-label="Mansa, back to top">
          <Logo />
        </a>

        <nav aria-label="Primary" className={styles.nav}>
          <ul role="list" className={styles.navList}>
            {primaryNav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={styles.navLink}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <a href={links.logIn} className={`${styles.navLink} ${styles.login}`}>
            Log in
          </a>
          <ButtonLink href={links.signUp} size="sm">
            Get started
          </ButtonLink>
          <MobileMenu items={primaryNav} logIn={links.logIn} signUp={links.signUp} />
        </div>
      </div>
    </header>
  );
}
