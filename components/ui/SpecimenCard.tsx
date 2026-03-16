"use client";

import { motion } from "framer-motion";

interface SpecimenCardProps {
  accentColor: string;
  topLeft?: React.ReactNode;
  title: string;
  description?: string;
  bottomLeft?: React.ReactNode;
  bottomRight?: React.ReactNode;
  /** Position style: centered above/below anchor */
  style?: React.CSSProperties;
  className?: string;
  /** For project cards: language badge + updated, name, description, stars/forks, View on GitHub */
  variant?: "project" | "skill";
}

export function SpecimenCard({
  accentColor,
  topLeft,
  title,
  description,
  bottomLeft,
  bottomRight,
  style,
  className = "",
  variant = "project",
}: SpecimenCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.98 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className={`rounded-lg border backdrop-blur-[12px] ${className}`}
      style={{
        background: "rgba(20, 15, 35, 0.96)",
        borderColor: "rgba(232,166,120,0.25)",
        borderTopWidth: "3px",
        borderTopColor: accentColor,
        padding: "18px 22px",
        width: variant === "project" ? 260 : undefined,
        maxWidth: "90vw",
        boxShadow: "0 20px 60px rgba(0,0,0,0.6), 0 0 30px rgba(232,166,120,0.08)",
        ...style,
      }}
    >
      {topLeft && <div className="flex items-center justify-between gap-2">{topLeft}</div>}
      <p className="mt-2 font-sans text-base font-medium text-offwhite">{title}</p>
      {description && (
        <p className="mt-1.5 font-sans text-[0.82rem] font-light leading-relaxed text-offwhite/65 line-clamp-3">
          {description}
        </p>
      )}
      {(bottomLeft || bottomRight) && (
        <>
          <div className="my-3 border-t border-white/5" />
          <div className="flex items-center justify-between gap-2">
            {bottomLeft && <div className="font-mono text-[0.65rem] text-amber">{bottomLeft}</div>}
            {bottomRight && <div className="font-mono text-[0.65rem] text-amber">{bottomRight}</div>}
          </div>
        </>
      )}
    </motion.div>
  );
}
