"use client";

/**
 * Subtle SVG noise/grain texture overlay (3-5% opacity) for a cinematic,
 * high-end feel. Applied as a fixed layer on top of the page.
 */

export function NoiseOverlay() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[2] opacity-[0.04]"
      aria-hidden
    >
      <svg className="h-full w-full">
        <filter id="noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="4"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>
    </div>
  );
}
