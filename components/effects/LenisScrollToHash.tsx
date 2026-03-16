"use client";

/**
 * Listens for anchor link clicks and uses Lenis scrollTo for smooth scroll.
 * Requires LenisProvider (useScroll provides lenis).
 */

import { useEffect } from "react";
import { useScroll } from "@/lib/scroll-context";

export function LenisScrollToHash() {
  const { lenis } = useScroll();

  useEffect(() => {
    if (!lenis) return;

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor || anchor.getAttribute("href") === "#") return;
      const id = anchor.getAttribute("href")?.slice(1);
      if (!id) return;
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el, { offset: -80 });
      }
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [lenis]);

  return null;
}
