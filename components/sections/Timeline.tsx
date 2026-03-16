"use client";

import { useFadeIn } from "@/hooks/useFadeIn";
import { TimelineItem } from "@/components/ui/TimelineItem";
import { TIMELINE_ITEMS } from "@/lib/constants";

export function Timeline() {
  const headingRef = useFadeIn<HTMLHeadingElement>(0.2);
  return (
    <section id="experience" className="relative scroll-mt-20 overflow-hidden py-24 px-4">
      <div
        className="pointer-events-none absolute left-1/4 top-0 h-[400px] w-[400px] rounded-full opacity-[0.08]"
        style={{
          background: "radial-gradient(circle, rgba(232,166,120,0.4) 0%, transparent 70%)",
          filter: "blur(120px)",
        }}
      />
      <div
        className="pointer-events-none absolute bottom-1/4 right-0 h-[450px] w-[450px] rounded-full opacity-[0.1]"
        style={{
          background: "radial-gradient(circle, rgba(68,23,72,0.5) 0%, transparent 70%)",
          filter: "blur(120px)",
        }}
      />
      <div className="relative mx-auto max-w-3xl">
        <h2 ref={headingRef} className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-light italic text-offwhite">
          Experience & Education
        </h2>

        <div className="relative mt-16 pl-8 lg:pl-12">
          {/* Dashed vertical thread */}
          <div
            className="absolute left-0 top-0 bottom-0 w-px"
            style={{ borderLeft: "1px dashed rgba(232,193,200,0.25)" }}
            aria-hidden
          />

          <div className="space-y-16">
            {TIMELINE_ITEMS.map((entry, index) => (
              <TimelineItem
                key={`${entry.organization}-${entry.title}-${index}`}
                entry={entry}
                index={index}
                isMostRecent={index === 0}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
