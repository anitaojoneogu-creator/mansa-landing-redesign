"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import styles from "./Developers.module.css";

/** Copies text and announces the result politely to screen readers. */
export function CopyButton({ text }: { text: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    timer.current = window.setTimeout(() => setStatus("idle"), 2000);
  };

  return (
    <>
      <button type="button" className={styles.copyButton} onClick={copy} data-status={status}>
        <Icon name={status === "copied" ? "check" : "copy"} />
        <span>{status === "copied" ? "Copied" : "Copy"}</span>
        <span className="visually-hidden"> example request</span>
      </button>
      <span className="visually-hidden" role="status">
        {status === "copied" ? "Example request copied to clipboard" : status === "failed" ? "Copy failed" : ""}
      </span>
    </>
  );
}
