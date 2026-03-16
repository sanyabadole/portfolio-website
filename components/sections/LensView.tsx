"use client";

import { useRef, useState, useMemo, useEffect } from "react";
import type { SkillCategory, SkillItem } from "@/lib/skillsData";

function getSlotPositions(n: number, radius: number): Array<{ x: number; y: number }> {
  const positions: Array<{ x: number; y: number }> = [];
  if (n === 0) return positions;

  const r1 = radius * 0.32;
  const r2 = radius * 0.6;
  const r3 = radius * 0.82;

  let idx = 0;
  if (idx < n) {
    positions.push({ x: 0, y: 0 });
    idx++;
  }

  const count1 = Math.min(6, n - 1);
  for (let i = 0; i < count1 && idx < n; i++, idx++) {
    const angle = (i / 6) * 2 * Math.PI - Math.PI / 2;
    positions.push({ x: r1 * Math.cos(angle), y: r1 * Math.sin(angle) });
  }

  const count2 = Math.min(12, Math.max(0, n - 7));
  for (let i = 0; i < count2 && idx < n; i++, idx++) {
    const angle = (i / 12) * 2 * Math.PI - Math.PI / 2;
    positions.push({ x: r2 * Math.cos(angle), y: r2 * Math.sin(angle) });
  }

  const count3 = Math.max(0, n - 19);
  for (let i = 0; i < count3 && idx < n; i++, idx++) {
    const angle = (i / count3) * 2 * Math.PI - Math.PI / 2;
    positions.push({ x: r3 * Math.cos(angle), y: r3 * Math.sin(angle) });
  }

  return positions;
}

function blobSizePx(level: number): number {
  if (level >= 5) return 82;
  if (level >= 4) return 68;
  if (level >= 3) return 55;
  if (level >= 2) return 42;
  return 32;
}

function levelOpacity(level: number): number {
  const o = [0.2, 0.38, 0.55, 0.72, 0.88];
  return o[Math.min(level - 1, 4)] ?? 0.5;
}

function blobFontSize(level: number): string {
  if (level >= 5) return "0.68rem";
  if (level >= 4) return "0.62rem";
  if (level >= 3) return "0.58rem";
  if (level >= 2) return "0.52rem";
  return "0.46rem";
}

function levelLabel(level: number): string {
  if (level >= 5) return "Expert";
  if (level >= 4) return "Proficient";
  return "Familiar";
}

function hexToRgba(hex: string, alpha: number): string {
  const m = hex.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  if (!m) return `rgba(128,128,128,${alpha})`;
  return `rgba(${parseInt(m[1], 16)},${parseInt(m[2], 16)},${parseInt(m[3], 16)},${alpha})`;
}

interface LensViewProps {
  category: SkillCategory;
  color: string;
  onBack: () => void;
  isExiting: boolean;
}

export function LensView({ category, color, onBack, isExiting }: LensViewProps) {
  const circleRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 290, height: 290 });
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(null);

  useEffect(() => {
    const el = circleRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      setDimensions({ width, height });
    });
    ro.observe(el);
    setDimensions({ width: el.offsetWidth, height: el.offsetHeight });
    return () => ro.disconnect();
  }, []);

  const centerX = dimensions.width / 2;
  const centerY = dimensions.height / 2;
  const placementRadius = (Math.min(dimensions.width, dimensions.height) / 2) * 0.78;

  const positions = useMemo(
    () => getSlotPositions(category.skills.length, placementRadius),
    [category.skills.length, placementRadius]
  );

  const handleBack = () => {
    onBack();
  };

  return (
    <div
      className="lens-view-container flex w-full flex-col items-center"
      style={{
        animation: isExiting ? "zoom-out-lens 300ms cubic-bezier(0.34, 1.56, 0.64, 1) forwards" : "zoom-in-lens 400ms cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
      }}
    >
      <button
        type="button"
        onClick={handleBack}
        className="mb-4 font-mono text-[0.72rem] transition-colors hover:translate-x-[-3px]"
        style={{ color: "rgba(232,166,120,0.8)", cursor: "pointer" }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = "#E8A678";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = "rgba(232,166,120,0.8)";
        }}
      >
        ← Back to slides
      </button>

      <p
        className="mb-4 font-mono text-[0.7rem]"
        style={{ letterSpacing: "0.12em", color }}
      >
        {category.label.toUpperCase()} · {category.skills.length} skills
      </p>

      <div className="relative flex justify-center">
      <div
        ref={circleRef}
        className="lens-circle relative overflow-hidden rounded-full"
        style={{
          width: "min(580px, 88vw)",
          height: "min(580px, 88vw)",
          border: "5px solid rgba(180,162,130,0.28)",
          boxShadow:
            `0 0 0 3px rgba(20,15,32,0.95), 0 0 0 6px rgba(180,162,130,0.14), 0 0 0 8px rgba(20,15,32,0.8), 0 0 0 10px rgba(180,162,130,0.08), 0 0 80px rgba(0,0,0,0.7), inset 0 0 120px rgba(0,0,0,0.6), inset 0 0 60px ${hexToRgba(color, 0.06)}`,
          background: `radial-gradient(circle at 48% 44%, ${hexToRgba(color, 0.1)} 0%, rgba(30,22,45,0.97) 55%, rgba(12,8,20,1) 100%)`,
        }}
      >
        {/* Chromatic aberration */}
        <div
          className="pointer-events-none absolute inset-0 z-10 rounded-full"
          style={{
            background: `radial-gradient(circle at 50% 50%, transparent 82%, ${hexToRgba(color, 0.04)} 88%, rgba(80,40,100,0.08) 93%, transparent 100%)`,
          }}
        />
        {/* Glare */}
        <div
          className="pointer-events-none absolute top-[4%] left-[6%] z-10 rounded-full"
          style={{
            width: "32%",
            height: "26%",
            background: "radial-gradient(ellipse at 40% 35%, rgba(255,252,242,0.045) 0%, transparent 70%)",
            transform: "rotate(-25deg)",
          }}
        />

        {category.skills.map((skill, i) => {
          const pos = positions[i];
          if (!pos) return null;
          const size = blobSizePx(skill.level);
          const opacity = levelOpacity(skill.level);
          const isHovered = hoveredSkill?.name === skill.name;
          const left = centerX + pos.x;
          const top = centerY + pos.y;

          return (
            <div
              key={skill.name}
              className="skill-blob absolute flex cursor-default flex-col items-center justify-center rounded-full text-center transition-[transform,box-shadow] duration-200"
              style={{
                left,
                top,
                width: size,
                height: size,
                transform: `translate(-50%, -50%) scale(${isHovered ? 1.15 : 1})`,
                background: hexToRgba(color, opacity),
                border: `1px solid ${hexToRgba(color, Math.min(1, opacity + 0.15))}`,
                boxShadow: isHovered
                  ? `0 0 24px ${hexToRgba(color, 0.45)}`
                  : skill.level >= 4
                    ? `0 0 16px ${hexToRgba(color, 0.3)}`
                    : "none",
                animation: isExiting
                  ? `blob-out 300ms cubic-bezier(0.34, 1.56, 0.64, 1) ${(category.skills.length - 1 - i) * 30}ms forwards`
                  : `blob-in 350ms cubic-bezier(0.34, 1.56, 0.64, 1) ${i * 60}ms forwards`,
                opacity: isExiting ? 0 : 1,
              }}
              onMouseEnter={() => setHoveredSkill(skill)}
              onMouseLeave={() => setHoveredSkill(null)}
            >
              <span
                className="max-w-[90%] px-1 font-mono font-medium leading-tight break-words"
                style={{
                  fontSize: blobFontSize(skill.level),
                  color: "rgba(255,255,255,0.92)",
                  textShadow: "0 1px 4px rgba(0,0,0,0.7)",
                  lineHeight: 1.2,
                }}
              >
                {skill.name}
              </span>
              {size >= 55 && (
                <div className="mt-0.5 flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((l) => (
                    <span
                      key={l}
                      className="h-1 w-1 rounded-full"
                      style={{
                        background: l <= skill.level ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.15)",
                        width: 4,
                        height: 4,
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {hoveredSkill && (
        <div
          className="absolute left-full z-20 ml-5 w-[200px] rounded-md border border-l-[3px] bg-[rgba(15,10,25,0.97)] p-3"
          style={{
            top: "50%",
            transform: "translateY(-50%)",
            borderColor: `${color}4D`,
            borderLeftColor: color,
          }}
        >
          <p className="font-sans text-[0.95rem] font-medium text-offwhite">{hoveredSkill.name}</p>
          <p className="mt-0.5 font-mono text-[0.6rem]" style={{ color }}>
            {levelLabel(hoveredSkill.level)}
          </p>
          <div className="my-2 border-t border-white/5" />
          <p className="font-sans text-[0.78rem] font-light leading-snug text-offwhite/65">{hoveredSkill.note}</p>
        </div>
      )}
      </div>
    </div>
  );
}
