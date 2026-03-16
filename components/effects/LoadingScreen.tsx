"use client";

/**
 * Elegant loading: name "Sanya Badole" in Cormorant Garamond fades in,
 * thin amber line draws underneath, then fade out. One-time (sessionStorage).
 */

import { useState, useEffect } from "react";

const LOADING_KEY = "portfolio-loaded";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [phase, setPhase] = useState<"name" | "line" | "out">("name");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(LOADING_KEY)) {
      setVisible(false);
      return;
    }

    const t1 = setTimeout(() => setPhase("line"), 800);
    const t2 = setTimeout(() => setPhase("out"), 1800);
    const t3 = setTimeout(() => {
      sessionStorage.setItem(LOADING_KEY, "1");
      setVisible(false);
    }, 2400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[9998] flex flex-col items-center justify-center bg-[#1B1D31]"
      style={{
        opacity: phase === "out" ? 0 : 1,
        transition: "opacity 0.6s ease-out",
      }}
    >
      <h1
        className="font-display text-[clamp(4rem,12vw,9rem)] font-bold tracking-tight text-[#F5F0FF]"
        style={{
          opacity: phase === "name" ? 1 : 1,
          transition: "opacity 0.8s ease-out",
          textShadow: "0 0 60px rgba(232, 166, 120, 0.3)",
        }}
      >
        Sanya Badole
      </h1>
      <div
        className="mt-4 h-px bg-amber"
        style={{
          width: phase === "line" || phase === "out" ? "120px" : "0",
          transition: "width 0.5s ease-out 0.3s",
        }}
      />
    </div>
  );
}
