/**
 * The Mansa mark (an outer Π interlocked with an inner U), redrawn as a clean hairline.
 * Coordinates follow /brand/logo-mark.webp (1423×1248). pathLength=1 lets CSS
 * "carve" it in with stroke-dashoffset.
 */
export function Meander({ className }: { className?: string }) {
  return (
    <svg viewBox="-2 -2 1427 1252" className={className} aria-hidden="true" focusable="false">
      <path
        d="M0 1248V0h1423v1248h-201V178H205v1070zM385 320h211v677h224V320h212v928H385z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
        pathLength={1}
      />
    </svg>
  );
}
