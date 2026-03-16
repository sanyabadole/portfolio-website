"use client";

/**
 * Fixed gradient (z-index -2) + radial spotlight that follows cursor (z-index -1).
 * Updates --mouse-x and --mouse-y on mousemove for the spotlight.
 */

import { useEffect } from "react";

export function FixedBackground() {
  useEffect(() => {
    const root = document.documentElement;
    const onMove = (e: MouseEvent) => {
      root.style.setProperty("--mouse-x", `${e.clientX}px`);
      root.style.setProperty("--mouse-y", `${e.clientY}px`);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      <div className="bg-fixed-gradient" aria-hidden />
      <div className="bg-spotlight" aria-hidden />
    </>
  );
}
