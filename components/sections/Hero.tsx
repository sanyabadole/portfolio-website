"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ExternalLink } from "lucide-react";
import { SITE, HERO_SUBTITLES } from "@/lib/constants";
import { UMAPBackground } from "@/components/effects/UMAPBackground";

export function Hero() {
  const [subtitleIndex, setSubtitleIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setSubtitleIndex((i) => (i + 1) % HERO_SUBTITLES.length);
    }, 3000);
    return () => clearInterval(t);
  }, []);

  const nameLetters = SITE.name.split("");

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden px-0 pt-20 md:flex md:items-stretch"
    >
      <div
        className="pointer-events-none absolute -right-32 top-0 h-[500px] w-[500px] rounded-full opacity-[0.12]"
        style={{
          background: "radial-gradient(circle, rgba(232,166,120,0.4) 0%, transparent 70%)",
          filter: "blur(120px)",
        }}
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-0 h-[400px] w-[400px] rounded-full opacity-[0.1]"
        style={{
          background: "radial-gradient(circle, rgba(68,23,72,0.5) 0%, transparent 70%)",
          filter: "blur(120px)",
        }}
      />

      {/* Left column: editorial content */}
      <div className="relative z-10 flex w-full flex-col justify-center px-8 py-16 md:w-[45%] md:max-w-xl md:pl-12 lg:pl-20">
        <p
          className="font-mono text-[0.65rem] uppercase tracking-[0.3em] text-amber/80"
          style={{ color: "rgba(232,166,120,0.8)" }}
        >
          Bioinformatics Researcher
        </p>
        <h1 className="mt-2 flex flex-wrap font-display text-[clamp(4rem,10vw,9rem)] font-bold leading-[0.95] tracking-[-0.02em] text-offwhite">
          {nameLetters.map((letter, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              style={{ textShadow: "0 0 60px rgba(232, 166, 120, 0.3)" }}
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
        </h1>
        <div className="mt-4 h-px w-[60px] bg-amber" />
        <p className="mt-6 font-sans text-[clamp(1rem,2vw,1.3rem)] font-light uppercase tracking-[0.15em] text-offwhite/80">
          {HERO_SUBTITLES[subtitleIndex]}
        </p>
        <p className="mt-6 font-sans text-base font-light leading-relaxed text-offwhite/75">
          {SITE.tagline}
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="inline-flex items-center px-9 py-3.5 font-sans text-[0.85rem] font-medium uppercase tracking-[0.1em] text-white transition-transform hover:scale-[1.02]"
            style={{
              background: "linear-gradient(135deg, #903249, #E8A678)",
              borderRadius: "2px",
              boxShadow: "0 4px 24px rgba(232,166,120,0.25)",
            }}
          >
            View My Work
            <ArrowDown className="ml-2 h-4 w-4" />
          </a>
          <a
            href={SITE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center border px-9 py-3.5 font-sans text-[0.85rem] font-medium uppercase tracking-[0.1em] text-blush/80 transition-colors hover:border-amber hover:text-amber"
            style={{ borderColor: "rgba(232,193,200,0.3)", borderRadius: "2px" }}
          >
            Download Resume
            <ExternalLink className="ml-2 h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Right column: UMAP scatter */}
      <div className="relative h-[50vh] w-full md:h-auto md:w-[55%]">
        <UMAPBackground />
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 font-sans text-xs text-blush/60 hover:text-amber/80"
        aria-label="Scroll to About"
      >
        <span>Scroll</span>
        <ArrowDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  );
}
