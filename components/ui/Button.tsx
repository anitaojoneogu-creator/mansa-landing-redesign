import type { ReactNode } from "react";
import { Icon } from "./Icon";
import styles from "./Button.module.css";

type Variant = "primary" | "secondary" | "quiet";
type Size = "md" | "sm";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  /** Show a trailing arrow that nudges forward on hover. */
  arrow?: boolean;
  className?: string;
};

/** A link styled as a button. Every call-to-action on this page navigates, so it's always an <a>. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = false,
  className,
}: ButtonLinkProps) {
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      className={[styles.button, styles[variant], styles[size], className].filter(Boolean).join(" ")}
      {...(external ? { rel: "noopener" } : {})}
    >
      <span>{children}</span>
      {arrow ? <Icon name="arrow" className={styles.arrow} /> : null}
    </a>
  );
}
