"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SkillBadgeProps {
  label: string;
  className?: string;
}

export function SkillBadge({ label, className }: SkillBadgeProps) {
  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      className={cn(
        "inline-flex items-center rounded-full border border-amber/30 bg-amber/10 px-3 py-1 font-mono text-[0.75rem] font-light tracking-[0.1em] text-amber",
        className
      )}
    >
      {label}
    </motion.span>
  );
}
