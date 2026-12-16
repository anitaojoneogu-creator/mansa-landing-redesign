import Image from "next/image";
import styles from "./DeviceShot.module.css";

/**
 * A real product screenshot in a restrained phone frame.
 * `crop` (0–1) shows only the top fraction of the screen, fading out at the bottom.
 */
export function DeviceShot({
  src,
  width,
  height,
  alt,
  priority = false,
  crop,
  className,
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  priority?: boolean;
  crop?: number;
  className?: string;
}) {
  return (
    <figure
      className={[styles.device, crop ? styles.cropped : "", className].filter(Boolean).join(" ")}
    >
      <div
        className={styles.screen}
        style={{ "--_ratio": `${width} / ${Math.round(height * (crop ?? 1))}` } as React.CSSProperties}
      >
        <Image
          /* next/image does not add basePath to string sources. */
          src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`}
          width={width}
          height={height}
          alt={alt}
          sizes="(min-width: 64rem) 20rem, 18rem"
          {...(priority ? { loading: "eager", fetchPriority: "high" } : { loading: "lazy" })}
        />
      </div>
    </figure>
  );
}
