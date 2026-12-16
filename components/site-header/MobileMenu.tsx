"use client";

import { useRef } from "react";
import type { NavLink } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import styles from "./MobileMenu.module.css";

/**
 * Small-screen navigation in a native modal <dialog>: focus is trapped and
 * restored, Esc closes it and the page behind is inert, all for free.
 */
export function MobileMenu({ items, logIn, signUp }: { items: NavLink[]; logIn: string; signUp: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button type="button" className={styles.trigger} onClick={open} aria-haspopup="dialog">
        <Icon name="menu" />
        <span className="visually-hidden">Open menu</span>
      </button>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label="Menu"
        onClick={(event) => {
          // A click on the backdrop lands on the <dialog> itself.
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className={styles.sheet}>
          <div className={styles.top}>
            <span className={styles.title}>Menu</span>
            <button type="button" className={styles.trigger} onClick={close} autoFocus>
              <Icon name="close" />
              <span className="visually-hidden">Close menu</span>
            </button>
          </div>
          <nav aria-label="Mobile">
            <ul role="list" className={styles.list}>
              {items.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={styles.link} onClick={close}>
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={logIn} className={styles.link}>
                  Log in
                </a>
              </li>
            </ul>
          </nav>
          <ButtonLink href={signUp} arrow className={styles.cta}>
            Get started free
          </ButtonLink>
        </div>
      </dialog>
    </>
  );
}
