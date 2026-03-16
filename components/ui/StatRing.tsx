"use client";

import { useRef, useState, useEffect } from "react";

const CIRCUMFERENCE = 2 * Math.PI * 42;

interface StatRingProps {
  value: number;
  max: number;
  label: string;
  suffix: string;
  color: string;
}

export function StatRing({ value, max, label, suffix, color }: StatRingProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState(false);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    if (!svgRef.current) return;
    const el = svgRef.current;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          const t = setTimeout(() => setAnimated(true), 50);
          return () => clearTimeout(t);
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const ratio = Math.min(value / max, 1);
  const dashOffset = CIRCUMFERENCE * (1 - (animated ? ratio : 0));
  const displayValue = value % 1 !== 0 ? value.toFixed(1) : String(value);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 100 100"
      width={110}
      height={110}
      className="shrink-0"
      aria-label={`${label}: ${displayValue}${suffix}`}
    >
      <circle
        cx={50}
        cy={50}
        r={42}
        fill="none"
        stroke="rgba(255,255,255,0.06)"
        strokeWidth={6}
      />
      <circle
        cx={50}
        cy={50}
        r={42}
        fill="none"
        stroke={color}
        strokeWidth={6}
        strokeLinecap="round"
        strokeDasharray={CIRCUMFERENCE}
        strokeDashoffset={dashOffset}
        transform="rotate(-90 50 50)"
        style={{
          transition: visible ? "stroke-dashoffset 1.5s ease-out" : "none",
        }}
      />
      <text
        x={50}
        y={46}
        textAnchor="middle"
        fill="white"
        fontFamily="Cormorant Garamond, serif"
        fontSize={22}
        fontWeight={600}
      >
        {displayValue}{suffix}
      </text>
      <text
        x={50}
        y={60}
        textAnchor="middle"
        fill="rgba(232,166,120,0.7)"
        fontFamily="DM Mono, monospace"
        fontSize={7}
      >
        {label}
      </text>
    </svg>
  );
}
