"use client";

/**
 * Subtle horizontal scanline overlay (repeating-linear-gradient at 2px intervals, ~2% opacity)
 * for a slight monitor/screen texture across the site.
 */

export function ScanlineOverlay() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[1] opacity-[0.02]"
      aria-hidden
      style={{
        backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)",
      }}
    />
  );
}
