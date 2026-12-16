import styles from "./Logo.module.css";

/**
 * The Mansa lockup, recoloured with CSS masking so it follows the theme
 * (oxblood on cream, cream on espresso). The mask crops the lockup's tiny
 * "by African Languages Lab" line, which is illegible at header size; the
 * attribution is set as real text elsewhere.
 * TODO(brand): replace the raster source with an SVG lockup when available.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={[styles.logo, className].filter(Boolean).join(" ")} role="img" aria-label="Mansa" />
  );
}
