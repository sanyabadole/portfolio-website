"use client";

import { useMemo, useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { GitHubRepo } from "@/lib/types";

/** 7 fixed positions: cx%, cy% from center of .petri-inner */
const COLONY_POSITIONS: Array<[number, number]> = [
  [50, 50],
  [50, 17],
  [74, 28],
  [74, 72],
  [50, 83],
  [26, 72],
  [26, 28],
];

/** Cell offsets in px from colony center. Colony 0 uses all 11; others use 7-9. */
const CELL_OFFSETS: Array<[number, number]> = [
  [0, 0],
  [-14, -12],
  [16, -10],
  [-18, 10],
  [14, 14],
  [0, -20],
  [22, 2],
  [-8, 20],
  [-24, -2],
  [10, -22],
  [26, -16],
];

const COLORS: Record<string, { color: string; light: string; dark: string }> = {
  Python: { color: "#E8A678", light: "#F0C4A0", dark: "#C07848" },
  R: { color: "#A34054", light: "#C86070", dark: "#782838" },
  "Jupyter Notebook": { color: "#B06080", light: "#D08090", dark: "#804060" },
  Shell: { color: "#7868A8", light: "#9888C8", dark: "#584888" },
  Bash: { color: "#7868A8", light: "#9888C8", dark: "#584888" },
  TypeScript: { color: "#D4A0B8", light: "#E8C0D0", dark: "#A47090" },
  JavaScript: { color: "#D4A0B8", light: "#E8C0D0", dark: "#A47090" },
};
const DEFAULT_COLOR = { color: "#9898B8", light: "#B8B8D8", dark: "#787898" };

function seededRandom(seed: number) {
  return () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
}

function formatRepoName(name: string) {
  return name.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function formatDate(dateStr: string) {
  try {
    return new Date(dateStr).toLocaleDateString("en-US", { month: "short", year: "numeric" });
  } catch {
    return "";
  }
}

interface ColonyDishProps {
  repos: GitHubRepo[];
  featuredId: number | null;
  matchesFilter: (repo: GitHubRepo) => boolean;
}

export function ColonyDish({ repos, featuredId: featuredRepoId, matchesFilter }: ColonyDishProps) {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [showCard, setShowCard] = useState(false);
  const cardTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const featuredRepo = useMemo(() => repos.find((r) => r.id === featuredRepoId) ?? repos[0], [repos, featuredRepoId]);
  const colonyRepos = useMemo(() => {
    const rest = repos.filter((r) => r.id !== featuredRepo?.id);
    return rest.slice(0, 6);
  }, [repos, featuredRepo]);

  const colonies = useMemo(() => {
    const list: Array<{ repo: GitHubRepo; cx: number; cy: number; index: number }> = [];
    if (featuredRepo) list.push({ repo: featuredRepo, cx: COLONY_POSITIONS[0][0], cy: COLONY_POSITIONS[0][1], index: 0 });
    colonyRepos.forEach((repo, i) => {
      const pos = COLONY_POSITIONS[i + 1];
      if (pos) list.push({ repo, cx: pos[0], cy: pos[1], index: i + 1 });
    });
    return list;
  }, [featuredRepo, colonyRepos]);

  useEffect(() => {
    if (hoveredId !== null) {
      cardTimeoutRef.current = setTimeout(() => setShowCard(true), 60);
    } else {
      setShowCard(false);
      if (cardTimeoutRef.current) clearTimeout(cardTimeoutRef.current);
    }
    return () => {
      if (cardTimeoutRef.current) clearTimeout(cardTimeoutRef.current);
    };
  }, [hoveredId]);

  const hoveredColony = hoveredId != null ? colonies.find((c) => c.repo.id === hoveredId) : null;

  return (
    <div className="petri-outer" aria-label="Project colonies on petri dish">
      <div className="petri-inner">
        {/* Second specular highlight (bottom-right) */}
        <div
          className="pointer-events-none absolute rounded-full"
          style={{
            bottom: "8%",
            right: "10%",
            width: "25%",
            height: "20%",
            background: "radial-gradient(ellipse, rgba(255,245,210,0.02) 0%, transparent 70%)",
          }}
        />
        {colonies.map(({ repo, cx, cy, index }) => (
          <Colony
            key={repo.id}
            repo={repo}
            cx={cx}
            cy={cy}
            index={index}
            isHovered={hoveredId === repo.id}
            othersDimmed={hoveredId !== null && hoveredId !== repo.id}
            matchesFilter={matchesFilter(repo)}
            onMouseEnter={() => setHoveredId(repo.id)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => window.open(repo.html_url, "_blank", "noopener,noreferrer")}
          />
        ))}

        <AnimatePresence>
          {showCard && hoveredColony && (
            <SpecimenPopover
              repo={hoveredColony.repo}
              cx={hoveredColony.cx}
              cy={hoveredColony.cy}
              onClose={() => setHoveredId(null)}
            />
          )}
        </AnimatePresence>

        {/* Scale bar */}
        <div
          className="absolute font-mono text-[0.5rem]"
          style={{ bottom: "6%", right: "8%", color: "rgba(255,255,255,0.15)" }}
        >
          <div className="h-px w-9 bg-white/12" />
          <span className="mt-0.5 block">10μm</span>
        </div>
        {/* Isolate count */}
        <div
          className="absolute font-mono text-[0.55rem]"
          style={{ top: "8%", left: "10%", color: "rgba(220,195,140,0.25)" }}
        >
          n = {colonies.length} isolates
        </div>
      </div>
    </div>
  );
}

function SpecimenPopover({
  repo,
  cx,
  cy,
  onClose,
}: {
  repo: GitHubRepo;
  cx: number;
  cy: number;
  onClose: () => void;
}) {
  const colors = COLORS[repo.language ?? ""] ?? DEFAULT_COLOR;
  const topHalf = cy < 50;
  const cardAlign = cx < 35 ? "left" : cx > 65 ? "right" : "center";

  return (
    <div
      className="absolute z-[100] flex flex-col items-center"
      style={{
        left: `${cx}%`,
        top: `${cy}%`,
        transform: "translate(-50%, 0)",
        marginTop: topHalf ? 80 : -200,
      }}
      onMouseLeave={onClose}
    >
      {/* Connector line */}
      <div
        className="absolute w-0 border-l border-dashed"
        style={{
          height: 60,
          borderColor: colors.color,
          opacity: 0.3,
          bottom: topHalf ? "100%" : "auto",
          top: topHalf ? "auto" : "100%",
          marginLeft: -1,
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: topHalf ? 12 : -12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: topHalf ? 8 : -8 }}
        transition={{ duration: 0.18, ease: [0.34, 1.56, 0.64, 1] }}
        className="pointer-events-none w-[240px] rounded-md border border-t-[3px] p-4 backdrop-blur-[16px]"
        style={{
          background: "rgba(18, 12, 28, 0.97)",
          borderColor: `${colors.color}59`,
          borderTopColor: colors.color,
          boxShadow: "0 20px 60px rgba(0,0,0,0.7), 0 0 30px rgba(0,0,0,0.12)",
          alignSelf: cardAlign === "left" ? "flex-start" : cardAlign === "right" ? "flex-end" : "center",
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className="rounded-full px-2 py-0.5 font-mono text-[0.58rem]"
            style={{ background: `${colors.color}30`, color: colors.color }}
          >
            {repo.language ?? "—"}
          </span>
          <span className="font-mono text-[0.58rem] text-offwhite/5">Updated {formatDate(repo.updated_at)}</span>
        </div>
        <p className="mt-2.5 font-sans text-[0.95rem] font-medium text-offwhite">{formatRepoName(repo.name)}</p>
        <p className="mt-1 font-sans text-[0.8rem] font-light leading-snug text-offwhite/6 line-clamp-3">
          {repo.description || "No description"}
        </p>
        <div className="my-2.5 border-t border-white/5" />
        <div className="flex items-center justify-between font-mono text-[0.62rem]">
          <span className="text-amber">⭐ {repo.stargazers_count} 🍴 {repo.forks_count}</span>
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
            style={{ color: colors.color }}
            onClick={(e) => e.stopPropagation()}
          >
            View →
          </a>
        </div>
      </motion.div>
    </div>
  );
}

function Colony({
  repo,
  cx,
  cy,
  index,
  isHovered,
  othersDimmed,
  matchesFilter,
  onMouseEnter,
  onMouseLeave,
  onClick,
}: {
  repo: GitHubRepo;
  cx: number;
  cy: number;
  index: number;
  isHovered: boolean;
  othersDimmed: boolean;
  matchesFilter: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClick: () => void;
}) {
  const rng = useMemo(() => seededRandom(repo.id), [repo.id]);
  const isFeatured = index === 0;
  const numCells = isFeatured ? 11 : 7 + Math.floor(rng() * 3);
  const cellScaleBase = isFeatured ? 1.2 : 1;
  const colors = COLORS[repo.language ?? ""] ?? DEFAULT_COLOR;

  const { cells, cellOpacity } = useMemo(() => {
    const list = CELL_OFFSETS.slice(0, numCells).map(([dx, dy], i) => {
      const size = i === 0 ? (isFeatured ? 28 : 18) : 10 + rng() * 18;
      const scale = i === 0 ? 1 : 0.5 + rng() * 0.4;
      const duration = 3 + rng() * 3;
      return { dx, dy, size, scale, duration, delay: i * 0.4 };
    });
    const opacity = 0.75 + rng() * 0.15;
    return { cells: list, cellOpacity: opacity };
  }, [numCells, isFeatured, rng]);

  const opacity = !matchesFilter ? 0.1 : othersDimmed ? 0.3 : 1;
  const scale = !matchesFilter ? 0.5 : othersDimmed ? 0.93 : isHovered ? 1.15 : 1;

  return (
    <div
      className="colony absolute flex w-fit cursor-pointer flex-col items-center transition-all duration-[250ms]"
      style={{
        left: `${cx}%`,
        top: `${cy}%`,
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity,
        pointerEvents: matchesFilter ? "all" : "none",
        cursor: matchesFilter ? "pointer" : "default",
        filter: `drop-shadow(0 0 8px ${colors.color}59)`,
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={(e) => {
        e.preventDefault();
        if (matchesFilter) onClick();
      }}
      aria-label={`Open ${repo.name} on GitHub`}
    >
      {/* Territory ring — inset -14px, does not affect colony layout */}
      <div
        className="pointer-events-none absolute rounded-full border border-dashed"
        style={{
          inset: -14,
          borderColor: colors.color,
          opacity: 0.18,
          animation: "territory-pulse 4s ease-in-out infinite",
        }}
      />
      {/* Cell cluster — flat on agar, no 3D */}
      <div className="relative" style={{ width: 80, height: 80 }}>
        {cells.map((cell, i) => (
          <div
            key={i}
            className="absolute rounded-full border-none"
            style={{
              left: "50%",
              top: "50%",
              width: cell.size * cellScaleBase,
              height: cell.size * cellScaleBase,
              marginLeft: cell.dx - (cell.size * cellScaleBase) / 2,
              marginTop: cell.dy - (cell.size * cellScaleBase) / 2,
              background: colors.color,
              opacity: cellOpacity,
              boxShadow: "none",
              transform: `scale(${cell.scale})`,
              animation: `cell-breathe ${cell.duration}s ease-in-out infinite`,
              animationDelay: `${cell.delay}s`,
            }}
          />
        ))}
        {isFeatured && (
          <div
            className="absolute rounded-full border-0 pointer-events-none"
            style={{
              left: -12,
              right: -12,
              top: -12,
              bottom: -12,
              animation: "featured-pulse 3s ease-in-out infinite",
            }}
          />
        )}
      </div>
      <p
        className="mt-2 max-w-[90px] text-center font-mono leading-tight"
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.72rem",
          letterSpacing: "0.08em",
          color: colors.color,
          opacity: 0.9,
          fontWeight: 400,
        }}
      >
        {isFeatured && <span className="block text-amber">★ FEATURED</span>}
        <span className="line-clamp-2">{formatRepoName(repo.name)}</span>
      </p>
    </div>
  );
}
