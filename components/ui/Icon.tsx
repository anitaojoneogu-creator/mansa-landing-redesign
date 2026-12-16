import type { IconName } from "@/content/site";

type Name = IconName | "arrow" | "external" | "check" | "copy" | "pause" | "play" | "menu" | "close";

/**
 * Rectilinear 24px glyphs drawn on the same square grid as the Mansa meander mark:
 * square caps, mitred joins, no curves. Decorative by default.
 */
const paths: Record<Name, string> = {
  chat: "M3.5 4.5h17v11h-9l-4.5 4v-4H3.5z",
  agent: "M4.5 19.5v-15h15v15h-11v-11h7v7h-3v-3",
  translate: "M3.5 3.5h10v10h-10zM10.5 10.5h10v10h-10z",
  transcribe: "M4 10v4M7 7v10M10 10v4M14 7.5h6M14 12h6M14 16.5h4",
  speech: "M4 7.5h7M4 12h7M4 16.5h5M15 10v4M18 6v12M21 10v4",
  interpret: "M3.5 3.5h10v7h-6l-4 3.5zM20.5 10.5h-10v7h6l4 3.5z",
  arrow: "M4 12h15M13 6l6 6-6 6",
  external: "M7 17L17 7M9 7h8v8",
  check: "M5 12.5l4.5 4.5L19 7.5",
  copy: "M8.5 8.5h11v11h-11zM15.5 8.5v-4h-11v11h4",
  pause: "M8 5v14M16 5v14",
  play: "M7 4.5l12 7.5-12 7.5z",
  menu: "M4 8h16M4 16h16",
  close: "M6 6l12 12M18 6L6 18",
};

export function Icon({
  name,
  className,
  label,
}: {
  name: Name;
  className?: string;
  /** Provide only when the icon carries meaning on its own. */
  label?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true, focusable: false })}
    >
      <path d={paths[name]} />
    </svg>
  );
}
