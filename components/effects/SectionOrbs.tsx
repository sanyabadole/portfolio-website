"use client";

/**
 * 2–3 large blurred radial gradient orbs per section for ambient color.
 * Colors match section accent. 300–600px, blur(80px), opacity 0.12–0.2.
 */

export function SectionOrbs({ accent = "#00ffcc" }: { accent?: string }) {
  const r = parseInt(accent.slice(1, 3), 16);
  const g = parseInt(accent.slice(3, 5), 16);
  const b = parseInt(accent.slice(5, 7), 16);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div
        className="absolute -left-32 top-1/4 h-[400px] w-[400px] rounded-full opacity-[0.15]"
        style={{
          background: `radial-gradient(circle, rgba(${r},${g},${b},0.4) 0%, transparent 70%)`,
          filter: "blur(80px)",
        }}
      />
      <div
        className="absolute -right-32 bottom-1/4 h-[350px] w-[350px] rounded-full opacity-[0.12]"
        style={{
          background: `radial-gradient(circle, rgba(${r},${g},${b},0.35) 0%, transparent 70%)`,
          filter: "blur(80px)",
        }}
      />
      <div
        className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.08]"
        style={{
          background: `radial-gradient(circle, rgba(${r},${g},${b},0.3) 0%, transparent 70%)`,
          filter: "blur(80px)",
        }}
      />
    </div>
  );
}
