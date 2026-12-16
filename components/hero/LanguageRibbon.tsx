"use client";

import { useState } from "react";
import type { Language } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import styles from "./LanguageRibbon.module.css";

/**
 * A slow, continuous line of language names in their own scripts: the page's signature.
 * The moving track is decorative (aria-hidden). The full accessible list lives in #languages.
 * WCAG 2.2.2: motion lasting over 5s has a pause control. Reduced motion shows a static line.
 */
export function LanguageRibbon({ languages }: { languages: Language[] }) {
  const [paused, setPaused] = useState(false);

  const track = (copy: number) => (
    <ul className={styles.track} role="list" data-copy={copy}>
      {languages.map((language) => (
        <li key={language.lang} className={styles.item}>
          <span lang={language.lang} dir={language.dir}>
            {language.endonym}
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className={styles.ribbon} data-paused={paused || undefined}>
      <div className={`container ${styles.inner}`}>
        <a href="#languages" className={styles.label}>
          <span className={styles.count}>74+</span>
          <span>languages &amp; accents</span>
        </a>

        <div className={styles.viewport} aria-hidden="true">
          <div className={styles.rail}>
            {track(0)}
            {track(1)}
          </div>
        </div>

        <button
          type="button"
          className={styles.toggle}
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
        >
          <Icon name={paused ? "play" : "pause"} />
          <span className="visually-hidden">Pause the moving list of languages</span>
        </button>
      </div>
    </div>
  );
}
