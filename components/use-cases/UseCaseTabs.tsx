"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { UseCase } from "@/content/site";
import styles from "./UseCases.module.css";

/**
 * WAI-ARIA tabs with automatic activation: roving tabindex,
 * ←/→ (and ↑/↓ when vertical), Home and End.
 * State changes on input, never on animation end, so rapid switching stays responsive.
 */
export function UseCaseTabs({ items }: { items: UseCase[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  const select = (index: number) => {
    const next = (index + items.length) % items.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const keys: Record<string, () => void> = {
      ArrowRight: () => select(active + 1),
      ArrowDown: () => select(active + 1),
      ArrowLeft: () => select(active - 1),
      ArrowUp: () => select(active - 1),
      Home: () => select(0),
      End: () => select(items.length - 1),
    };
    const action = keys[event.key];
    if (action) {
      event.preventDefault();
      action();
    }
  };

  return (
    <div className={`${styles.tabs} reveal`}>
      <div role="tablist" aria-label="Use cases" className={styles.tablist}>
        {items.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.id}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              className={styles.tab}
              onClick={() => setActive(index)}
              onKeyDown={onKeyDown}
            >
              <span className={styles.tabIndex} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              {item.label}
            </button>
          );
        })}
      </div>

      {items.map((item, index) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`${baseId}-panel-${item.id}`}
          aria-labelledby={`${baseId}-tab-${item.id}`}
          hidden={index !== active}
          tabIndex={0}
          className={styles.panel}
        >
          <h3 className={styles.panelTitle}>{item.title}</h3>
          <p className={styles.panelBody}>{item.body}</p>
          <p className={styles.product}>{item.product}</p>
        </div>
      ))}
    </div>
  );
}
