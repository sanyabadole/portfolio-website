"use client";

import { useState } from "react";
import { useFadeIn } from "@/hooks/useFadeIn";
import Image from "next/image";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { Microscope, Dna, Briefcase, Target } from "lucide-react";
import { SITE } from "@/lib/constants";
import { StatRing } from "@/components/ui/StatRing";

const BIO_CARDS = [
  {
    icon: Microscope,
    title: "Research Focus",
    accent: "#E8A678",
    body: "Single-cell multi-omics integration combining scRNA-seq, ATAC-seq, VDJ-seq, and spatial transcriptomics to dissect tumor-immune microenvironments. Focused on GBM biology and immunological cell state characterization to drive drug target discovery and therapeutic insights.",
  },
  {
    icon: Dna,
    title: "Current Work",
    accent: "#A34054",
    body: "Mapping the GBM tumor immune microenvironment via scRNA-seq, ATAC-seq, and spatial transcriptomics for drug target discovery. Developing RxBiome, a pharmacomicrobiomics drug discovery platform. Building an LLM-powered VS Code extension for reproducible bioinformatics, and containerized Nextflow pipelines for HPC-scale multi-omics analysis.",
  },
  {
    icon: Briefcase,
    title: "Industry Experience",
    accent: "#903249",
    body: "Bioinformatics Software Engineer intern at Boehringer Ingelheim (May–Nov 2025), processing 500GB+ multi-modal NGS datasets and writing 8K+ LOC production Python code with 95% test coverage deployed on OpenShift and AWS.",
  },
  {
    icon: Target,
    title: "What I'm Looking For",
    accent: "#E8C1C8",
    body: "Full-time roles in bioinformatics, computational biology, or drug discovery starting May 2026. Interested in leveraging single-cell genomics, multi-omics integration, and immunology to advance therapeutic target identification. Open to industry, pharma, biotech, and research institutions.",
  },
];

const STATS = [
  { value: 15, max: 20, label: "PROJECTS", suffix: "+", color: "var(--color-amber)" },
  { value: 30, max: 35, label: "TOOLS USED", suffix: "+", color: "var(--color-rose)" },
  { value: 4, max: 5, label: "PRESENTATIONS", suffix: "+", color: "var(--color-mauve)" },
  { value: 3.77, max: 4, label: "GPA", suffix: "", color: "var(--color-blush)" },
];

const socials = [
  { href: `https://github.com/${SITE.githubUsername}`, icon: Github, label: "GitHub" },
  { href: SITE.linkedInUrl, icon: Linkedin, label: "LinkedIn" },
  { href: `mailto:${SITE.email}`, icon: Mail, label: "Email" },
].filter((s) => !s.href.startsWith("["));

export function About() {
  const [hasImageError, setHasImageError] = useState(false);
  const headingRef = useFadeIn<HTMLHeadingElement>(0.2);

  return (
    <section id="about" className="relative scroll-mt-20 overflow-hidden py-24 px-4">
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-[500px] w-[500px] rounded-full opacity-[0.1]"
        style={{
          background: "radial-gradient(circle, rgba(232,166,120,0.4) 0%, transparent 70%)",
          filter: "blur(120px)",
        }}
      />
      <div
        className="pointer-events-none absolute bottom-1/4 left-0 h-[400px] w-[400px] rounded-full opacity-[0.08]"
        style={{
          background: "radial-gradient(circle, rgba(68,23,72,0.5) 0%, transparent 70%)",
          filter: "blur(120px)",
        }}
      />
      <div className="relative mx-auto max-w-6xl">
        <h2 ref={headingRef} className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-light italic text-offwhite">
          About Me
        </h2>

        <div className="mt-12 grid gap-12 lg:grid-cols-[38%_1fr]">
          {/* Left column: Photo + badge + social */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center lg:items-start"
          >
            <div className="profile-frame">
              {!hasImageError ? (
                <Image
                  src={SITE.profileImagePath}
                  alt={SITE.name}
                  width={280}
                  height={320}
                  className="object-cover"
                  onError={() => setHasImageError(true)}
                />
              ) : (
                <div
                  className="flex h-full w-full items-center justify-center font-display text-4xl font-semibold text-offwhite"
                  style={{
                    background: "linear-gradient(135deg, #441748 0%, #903249 50%, #E8A678 100%)",
                    clipPath: "polygon(15% 0%, 85% 0%, 100% 15%, 100% 85%, 85% 100%, 15% 100%, 0% 85%, 0% 15%)",
                  }}
                >
                  SB
                </div>
              )}
            </div>
            <div className="status-badge mt-6">
              <span className="pulse-dot" aria-hidden />
              Open to roles · May 2026
            </div>
            <div className="mt-6 flex gap-4">
              {socials.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="text-offwhite/60 transition-colors hover:text-amber"
                  aria-label={label}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right column: Bio cards + stats */}
          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              {BIO_CARDS.map((card, i) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="group cursor-default rounded border border-blush/10 p-5 transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: "linear-gradient(145deg, rgba(68,23,72,0.45), rgba(27,29,49,0.6))",
                    borderLeftWidth: "3px",
                    borderLeftColor: card.accent,
                    boxShadow: "none",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = `0 0 20px ${card.accent}40`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <card.icon className="mb-2 h-5 w-5" style={{ color: card.accent }} aria-hidden />
                  <p
                    className="font-sans text-[0.7rem] font-medium uppercase tracking-[0.12em]"
                    style={{ color: card.accent }}
                  >
                    {card.title}
                  </p>
                  <p className="mt-2 font-sans text-[0.88rem] font-light leading-relaxed" style={{ color: "rgba(245,240,255,0.7)" }}>
                    {card.body}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-12 flex flex-wrap justify-center gap-8 sm:justify-between"
            >
              {STATS.map((stat) => (
                <StatRing
                  key={stat.label}
                  value={stat.value}
                  max={stat.max}
                  label={stat.label}
                  suffix={stat.suffix}
                  color={stat.color}
                />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
