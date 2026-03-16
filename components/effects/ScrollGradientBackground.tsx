"use client";

/**
 * Full-page gradient that morphs with scroll position. Interpolates between
 * section gradient states (Hero → About → Projects → Experience → Skills → Contact)
 * using lerp. Diagonal sweep (135deg) with a slow rotating angle animation.
 * Uses CSS custom properties updated via requestAnimationFrame from scroll context.
 */

import { useRef, useEffect } from "react";
import { useScroll } from "@/lib/scroll-context";

const SECTIONS = [
  { from: "#0d0015", to: "#1a0030" },   // Hero
  { from: "#1a0030", to: "#001a1f" },   // About
  { from: "#001a1f", to: "#001208" },   // Projects
  { from: "#001208", to: "#1a0008" },   // Experience
  { from: "#1a0008", to: "#06001a" },   // Skills
  { from: "#06001a", to: "#050505" },   // Contact
];

function hexToRgb(hex: string): [number, number, number] {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? [parseInt(result[1], 16), parseInt(result[2], 16), parseInt(result[3], 16)]
    : [0, 0, 0];
}

function lerpColor(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): string {
  const r = Math.round(a[0] + (b[0] - a[0]) * t);
  const g = Math.round(a[1] + (b[1] - a[1]) * t);
  const bl = Math.round(a[2] + (b[2] - a[2]) * t);
  return `rgb(${r}, ${g}, ${bl})`;
}

export function ScrollGradientBackground() {
  const { scrollProgress } = useScroll();
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const segment = Math.min(Math.floor(scrollProgress * SECTIONS.length), SECTIONS.length - 1);
    const localT = (scrollProgress * SECTIONS.length) % 1;
    const s0 = SECTIONS[segment];
    const s1 = SECTIONS[Math.min(segment + 1, SECTIONS.length - 1)];

    const fromA = hexToRgb(s0.from);
    const fromB = hexToRgb(s1.from);
    const toA = hexToRgb(s0.to);
    const toB = hexToRgb(s1.to);

    const from = lerpColor(fromA, fromB, localT);
    const to = lerpColor(toA, toB, localT);

    el.style.setProperty("--gradient-from", from);
    el.style.setProperty("--gradient-to", to);
  }, [scrollProgress]);

  return <div ref={elRef} className="scroll-gradient-bg fixed inset-0 -z-[1]" aria-hidden />;
}
