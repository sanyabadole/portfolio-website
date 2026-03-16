"use client";

/**
 * Thin L-shaped corner brackets (targeting reticle style) that animate in on cards/panels.
 */

export function CornerBrackets({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden>
      <span className="absolute left-0 top-0 h-8 w-8 border-l-2 border-t-2 border-[var(--section-accent,#00ffcc)] opacity-60 transition-opacity group-hover:opacity-100" />
      <span className="absolute right-0 top-0 h-8 w-8 border-r-2 border-t-2 border-[var(--section-accent,#00ffcc)] opacity-60 transition-opacity group-hover:opacity-100" />
      <span className="absolute bottom-0 left-0 h-8 w-8 border-b-2 border-l-2 border-[var(--section-accent,#00ffcc)] opacity-60 transition-opacity group-hover:opacity-100" />
      <span className="absolute bottom-0 right-0 h-8 w-8 border-b-2 border-r-2 border-[var(--section-accent,#00ffcc)] opacity-60 transition-opacity group-hover:opacity-100" />
    </div>
  );
}
