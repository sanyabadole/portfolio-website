"use client";

import { motion } from "framer-motion";
import type { TimelineEntry } from "@/lib/types";

interface TimelineItemProps {
  entry: TimelineEntry;
  index: number;
  isMostRecent: boolean;
}

export function TimelineItem({ entry, index, isMostRecent }: TimelineItemProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="relative"
    >
      {/* Diamond marker on the dashed line */}
      <div
        className="absolute left-0 top-1.5 h-2 w-2 -translate-x-[calc(2rem+4px)] rotate-45 lg:-translate-x-[calc(3rem+4px)]"
        style={{
          background: isMostRecent ? "#E8A678" : "#A34054",
        }}
        aria-hidden
      />

      <div className="borderless space-y-2 pt-0">
        <h3 className="font-display text-[1.8rem] font-normal italic text-blush">
          {entry.organization}
        </h3>
        <p className="font-sans text-[0.75rem] font-medium uppercase tracking-[0.15em] text-white/50">
          {entry.title}
        </p>
        <p className="font-mono text-[0.7rem] text-amber/60">
          {entry.startDate} – {entry.endDate}
          {entry.location ? ` · ${entry.location}` : ""}
        </p>
        <ul className="mt-4 list-inside list-disc space-y-1.5 font-sans text-sm font-light leading-relaxed text-offwhite/75">
          {entry.description.map((bullet, i) => (
            <li key={i}>{bullet}</li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}
