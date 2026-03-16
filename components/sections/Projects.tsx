"use client";

import { useMemo, useState, useEffect } from "react";
import { useFadeIn } from "@/hooks/useFadeIn";
import { Search } from "lucide-react";
import { motion } from "framer-motion";
import type { GitHubRepo } from "@/lib/types";
import { FEATURED_REPOS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { ColonyDish } from "@/components/sections/ColonyDish";

const FEATURED_NAMES = ["gbm-drug-discovery", "gbm-dual-targeting", "portfolio-website"];

function formatRepoName(name: string) {
  return name.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

interface ProjectsProps {
  repos: GitHubRepo[];
  error?: boolean;
}

export function Projects({ repos, error }: ProjectsProps) {
  const [search, setSearch] = useState("");
  const [languageFilter, setLanguageFilter] = useState<string>("all");
  const [isMobile, setIsMobile] = useState(false);
  const headingRef = useFadeIn<HTMLHeadingElement>(0.2);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const check = () => setIsMobile(mq.matches);
    check();
    mq.addEventListener("change", check);
    return () => mq.removeEventListener("change", check);
  }, []);

  const languages = useMemo(() => {
    const set = new Set<string>();
    repos.forEach((r) => r.language && set.add(r.language));
    return Array.from(set).sort();
  }, [repos]);

  const filteredAndSorted = useMemo(() => {
    let list = [...repos];
    const featuredSet = new Set(FEATURED_REPOS);
    list.sort((a, b) => {
      const aFeat = featuredSet.has(a.name);
      const bFeat = featuredSet.has(b.name);
      if (aFeat && !bFeat) return -1;
      if (!aFeat && bFeat) return 1;
      return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
    });
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          (r.description?.toLowerCase().includes(q) ?? false)
      );
    }
    if (languageFilter !== "all") {
      list = list.filter((r) => r.language === languageFilter);
    }
    return list;
  }, [repos, search, languageFilter]);

  const featuredRepo = useMemo(() => {
    const byName = filteredAndSorted.find((r) => FEATURED_NAMES.some((n) => r.name.toLowerCase().includes(n.toLowerCase())));
    return byName ?? filteredAndSorted[0];
  }, [filteredAndSorted]);

  const dishRepos = useMemo(() => filteredAndSorted.slice(0, 7), [filteredAndSorted]);
  const overflowRepos = useMemo(() => filteredAndSorted.slice(7), [filteredAndSorted]);

  const matchesFilter = (repo: GitHubRepo) =>
    languageFilter === "all" || repo.language === languageFilter;

  if (error || repos.length === 0) {
    return (
      <section id="projects" className="scroll-mt-20 py-24 px-4">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-3xl font-light italic text-offwhite">
            Projects{" "}
            <span
              style={{
                fontFamily: "DM Mono",
                fontSize: "0.45em",
                letterSpacing: "0.15em",
                color: "rgba(232,166,120,0.5)",
                verticalAlign: "middle",
              }}
            >
              · PETRI DISH
            </span>
          </h2>
          <div className="mt-12 rounded-xl border border-blush/10 p-8 text-center" style={{ background: "rgba(68,23,72,0.3)" }}>
            <p className="text-offwhite/75">Projects could not be loaded. Check GitHub username or try again later.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="relative scroll-mt-20 overflow-hidden py-24 px-4">
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-[500px] w-[500px] rounded-full opacity-[0.1]"
        style={{
          background: "radial-gradient(circle, rgba(144,50,73,0.5) 0%, transparent 70%)",
          filter: "blur(120px)",
        }}
      />
      <div
        className="pointer-events-none absolute bottom-1/4 right-1/4 h-[450px] w-[450px] rounded-full opacity-[0.1]"
        style={{
          background: "radial-gradient(circle, rgba(163,64,84,0.5) 0%, transparent 70%)",
          filter: "blur(120px)",
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <h2 ref={headingRef} className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-light italic text-offwhite">
          Projects{" "}
          <span
            style={{
              fontFamily: "DM Mono",
              fontSize: "0.45em",
              letterSpacing: "0.15em",
              color: "rgba(232,166,120,0.5)",
              verticalAlign: "middle",
            }}
          >
            · PETRI DISH
          </span>
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center"
        >
          <div className="relative max-w-md flex-1">
            <Search className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-offwhite/40" />
            <input
              type="search"
              placeholder="Search by name or description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border-0 border-b bg-transparent py-2 pl-6 font-sans text-offwhite outline-none placeholder:text-offwhite/40"
              style={{ borderBottomColor: "rgba(232,166,120,0.3)" }}
            />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setLanguageFilter("all")}
              className={cn(
                "rounded-full border px-4 py-2 font-mono text-[0.7rem] tracking-wider transition-colors",
                languageFilter === "all"
                  ? "border-amber/50 bg-amber/15 text-amber"
                  : "border-white/10 bg-transparent text-offwhite/70 hover:border-white/20"
              )}
            >
              All
            </button>
            {languages.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguageFilter(lang)}
                className={cn(
                  "rounded-full border px-4 py-2 font-mono text-[0.7rem] tracking-wider transition-colors",
                  languageFilter === lang
                    ? "border-amber/50 bg-amber/15 text-amber"
                    : "border-white/10 bg-transparent text-offwhite/70 hover:border-white/20"
                )}
              >
                {lang}
              </button>
            ))}
          </div>
        </motion.div>

        {isMobile ? (
          <div className="mt-10 grid grid-cols-2 gap-4">
            {filteredAndSorted.map((repo) => (
              <MobileRepoCard key={repo.id} repo={repo} matchesFilter={matchesFilter(repo)} />
            ))}
          </div>
        ) : (
          <>
            <div className="mt-16">
              <ColonyDish
                repos={dishRepos}
                featuredId={featuredRepo?.id ?? null}
                matchesFilter={matchesFilter}
              />
            </div>
            {overflowRepos.length > 0 && (
              <div className="mt-16">
                <p className="mb-4 font-mono text-[0.7rem] tracking-[0.12em] text-offwhite/60">
                  Additional Isolates
                </p>
                <div
                  className="flex gap-4 overflow-x-auto pb-2"
                  style={{ scrollbarColor: "rgba(232,166,120,0.3) transparent" }}
                >
                  {overflowRepos.map((repo) => (
                    <OverflowCard key={repo.id} repo={repo} matchesFilter={matchesFilter(repo)} />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

const LANGUAGE_ACCENT: Record<string, string> = {
  Python: "#E8A678",
  R: "#A34054",
  Shell: "#903249",
  JavaScript: "#E8C1C8",
  TypeScript: "#E8C1C8",
  "Jupyter Notebook": "#A34054",
};
const DEFAULT_ACCENT = "#E8A678";

function MobileRepoCard({ repo, matchesFilter }: { repo: GitHubRepo; matchesFilter: boolean }) {
  const accent = LANGUAGE_ACCENT[repo.language ?? ""] ?? DEFAULT_ACCENT;
  return (
    <motion.a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      initial={false}
      animate={{ opacity: matchesFilter ? 1 : 0.1, scale: matchesFilter ? 1 : 0.5 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col rounded-xl border border-blush/10 p-4 transition-all hover:border-amber/30"
      style={{
        background: "linear-gradient(145deg, rgba(68,23,72,0.5), rgba(27,29,49,0.75))",
      }}
    >
      <span
        className="w-fit rounded-full px-2 py-0.5 font-mono text-[0.65rem]"
        style={{ background: `${accent}20`, color: accent }}
      >
        {repo.language ?? "—"}
      </span>
      <p className="mt-2 line-clamp-2 font-sans text-sm font-medium text-offwhite">{formatRepoName(repo.name)}</p>
      <p className="mt-1 line-clamp-2 font-sans text-[0.72rem] font-light text-offwhite/55">{repo.description || "No description"}</p>
      <p className="mt-2 font-mono text-[0.7rem] text-amber">View on GitHub →</p>
    </motion.a>
  );
}

function OverflowCard({ repo, matchesFilter }: { repo: GitHubRepo; matchesFilter: boolean }) {
  const accent = LANGUAGE_ACCENT[repo.language ?? ""] ?? DEFAULT_ACCENT;
  return (
    <motion.a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex w-[180px] shrink-0 flex-col rounded-lg border border-blush/10 p-4 backdrop-blur-[12px] transition-all hover:border-amber/25"
      style={{
        background: "rgba(20, 15, 35, 0.96)",
        borderTopWidth: 2,
        borderTopColor: accent,
        opacity: matchesFilter ? 1 : 0.2,
      }}
    >
      <span className="font-mono text-[0.6rem]" style={{ color: accent }}>{repo.language ?? "—"}</span>
      <p className="mt-2 font-sans text-sm font-medium text-offwhite">{formatRepoName(repo.name)}</p>
      <p className="mt-1 line-clamp-2 font-sans text-[0.75rem] font-light text-offwhite/65">{repo.description || "No description"}</p>
      <p className="mt-2 font-mono text-[0.65rem] text-amber">View on GitHub →</p>
    </motion.a>
  );
}
