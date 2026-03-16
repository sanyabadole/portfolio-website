"use client";

/**
 * Provides Lenis smooth scroll and normalized scroll position (0-1) for
 * ScrollGradientBackground and other effects. Integrates Lenis with GSAP ScrollTrigger.
 */

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollContextValue {
  scrollProgress: number; // 0 to 1
  lenis: Lenis | null;
}

const ScrollContext = createContext<ScrollContextValue>({
  scrollProgress: 0,
  lenis: null,
});

export function useScroll() {
  return useContext(ScrollContext);
}

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (typeof document === "undefined" || !document.body) return;

    const lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      smoothWheel: true,
    });

    setLenis(lenisInstance);

    function onScroll(e: { scroll: number }) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? e.scroll / docHeight : 0;
      setScrollProgress(progress);
    }

    lenisInstance.on("scroll", onScroll);
    lenisInstance.on("scroll", ScrollTrigger.update);

    function raf(time: number) {
      lenisInstance.raf(time);
      rafRef.current = requestAnimationFrame(raf);
    }
    rafRef.current = requestAnimationFrame(raf);

    return () => {
      lenisInstance.destroy();
      cancelAnimationFrame(rafRef.current);
      setLenis(null);
    };
  }, []);

  return (
    <ScrollContext.Provider value={{ scrollProgress, lenis }}>
      {children}
    </ScrollContext.Provider>
  );
}
