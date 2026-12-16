import type { ReactNode } from "react";
import styles from "./Developers.module.css";

/**
 * A deliberately tiny shell highlighter, run at build time (no client JS).
 * Strings, flags, env vars and the command name. Enough for one curl example.
 */
const TOKEN = /("(?:[^"\\]|\\.)*"|'[^']*'|\$[A-Z_]+|--?[a-z][a-z-]*|^curl\b)/gm;

export function highlightShell(source: string): ReactNode[] {
  return source.split(TOKEN).map((part, index) => {
    if (!part) return null;
    if (part === "curl") return <span key={index} className={styles.tokCommand}>{part}</span>;
    if (part.startsWith("$")) return <span key={index} className={styles.tokVar}>{part}</span>;
    if (part.startsWith('"') || part.startsWith("'")) return <span key={index} className={styles.tokString}>{part}</span>;
    if (part.startsWith("-")) return <span key={index} className={styles.tokFlag}>{part}</span>;
    return part;
  });
}
