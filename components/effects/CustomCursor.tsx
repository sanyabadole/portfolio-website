"use client";

/**
 * Single ring cursor: 28px, border amber, lerp 0.15. Expands to 44px on interactive elements.
 */

import React, { createContext, useContext, useEffect, useState, useRef, useCallback } from "react";

interface CursorState {
  x: number;
  y: number;
  lagX: number;
  lagY: number;
  isHovering: boolean;
}

const defaultState: CursorState = { x: 0, y: 0, lagX: 0, lagY: 0, isHovering: false };
const CursorContext = createContext<{ state: CursorState; setHover: (v: boolean) => void }>({
  state: defaultState,
  setHover: () => {},
});

export function useCursor() {
  return useContext(CursorContext);
}

const LERP = 0.15;

export function CustomCursorProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<CursorState>(defaultState);
  const [mounted, setMounted] = useState(false);
  const rafRef = useRef<number>(0);
  const lagRef = useRef({ x: 0, y: 0 });

  const setHover = useCallback((isHovering: boolean) => {
    setState((s) => ({ ...s, isHovering }));
  }, []);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted) return;
    const onMove = (e: MouseEvent) => setState((s) => ({ ...s, x: e.clientX, y: e.clientY }));
    const animate = () => {
      setState((s) => {
        lagRef.current.x += (s.x - lagRef.current.x) * LERP;
        lagRef.current.y += (s.y - lagRef.current.y) * LERP;
        return { ...s, lagX: lagRef.current.x, lagY: lagRef.current.y };
      });
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [mounted]);

  useEffect(() => {
    const hoverables = document.querySelectorAll("a, button, [role='button'], input, textarea, select");
    const onEnter = () => setState((s) => ({ ...s, isHovering: true }));
    const onLeave = () => setState((s) => ({ ...s, isHovering: false }));
    hoverables.forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });
    return () => {
      hoverables.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, [mounted]);

  if (!mounted) return <>{children}</>;

  const size = state.isHovering ? 44 : 28;

  return (
    <CursorContext.Provider value={{ state, setHover }}>
      {children}
      <div
        className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full border border-[rgba(232,166,120,0.7)] transition-[width,height] duration-200"
        style={{
          width: size,
          height: size,
          transform: `translate(${state.lagX}px, ${state.lagY}px) translate(-50%, -50%)`,
        }}
      />
    </CursorContext.Provider>
  );
}
