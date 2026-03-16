"use client";

import { useMemo, useRef, useEffect, useState } from "react";

const VIEW_WIDTH = 600;
const VIEW_HEIGHT = 500;

const CLUSTERS: Array<{
  name: string;
  center: [number, number];
  n: number;
  color: string;
  spread: number;
}> = [
  { name: "Genomics", center: [120, 180], n: 40, color: "#E8A678", spread: 80 },
  { name: "Programming", center: [320, 120], n: 35, color: "#A34054", spread: 75 },
  { name: "Workflows", center: [480, 280], n: 30, color: "#903249", spread: 85 },
  { name: "Cloud & HPC", center: [260, 350], n: 25, color: "#E8C1C8", spread: 70 },
  { name: "Health Informatics", center: [420, 160], n: 20, color: "#4DB8A0", spread: 90 },
];

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function generatePoints(isMobile: boolean) {
  const points: Array<{
    id: string;
    x: number;
    y: number;
    clusterIndex: number;
    color: string;
    radius: number;
    opacity: number;
    phase: number;
    amplitude: number;
    escapeX: number;
    escapeY: number;
  }> = [];
  let id = 0;
  const ratio = isMobile ? 0.4 : 1;
  CLUSTERS.forEach((c, ci) => {
    const n = Math.max(1, Math.round(c.n * ratio));
    for (let i = 0; i < n; i++) {
      const x = c.center[0] + (Math.random() - 0.5) * c.spread;
      const y = c.center[1] + (Math.random() - 0.5) * c.spread;
      points.push({
        id: `p-${id++}`,
        x,
        y,
        clusterIndex: ci,
        color: c.color,
        radius: 3 + Math.random() * 3,
        opacity: 0.5 + Math.random() * 0.35,
        phase: Math.random() * Math.PI * 2,
        amplitude: 1.5 + Math.random() * 2.5,
        escapeX: (Math.random() - 0.5) * 600,
        escapeY: (Math.random() - 0.5) * 600,
      });
    }
  });
  return points;
}

function getNeighborLines(
  points: Array<{ id: string; x: number; y: number; clusterIndex: number }>,
  k = 3
): Array<[number, number, number, number]> {
  const lines: Array<[number, number, number, number]> = [];
  const seen = new Set<string>();
  points.forEach((p, i) => {
    const dists = points
      .map((q, j) => ({ j, d: (p.x - q.x) ** 2 + (p.y - q.y) ** 2 }))
      .filter((x) => x.j !== i && points[x.j].clusterIndex === p.clusterIndex)
      .sort((a, b) => a.d - b.d)
      .slice(0, k);
    dists.forEach(({ j }) => {
      const key = [i, j].sort().join("-");
      if (!seen.has(key)) {
        seen.add(key);
        lines.push([p.x, p.y, points[j].x, points[j].y]);
      }
    });
  });
  return lines;
}

export function UMAPBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hoveredCluster, setHoveredCluster] = useState<number | null>(null);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; name: string } | null>(null);

  const pointsData = useMemo(() => generatePoints(isMobile), [isMobile]);
  const linesData = useMemo(
    () => getNeighborLines(pointsData),
    [pointsData]
  );

  const pointsRef = useRef(pointsData);
  pointsRef.current = pointsData;

  const rafRef = useRef<number>(0);
  const timeRef = useRef(0);
  const [animatedPoints, setAnimatedPoints] = useState(pointsData);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const check = () => setIsMobile(mq.matches);
    check();
    mq.addEventListener("change", check);
    return () => mq.removeEventListener("change", check);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const progress = Math.min(window.scrollY / 400, 1);
      setScrollProgress(easeInOutCubic(progress));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const speed = 0.0008;
    const tick = () => {
      timeRef.current += 16;
      const t = timeRef.current;
      const prog = scrollProgress;
      const pts = pointsRef.current;
      setAnimatedPoints(
        pts.map((p) => {
          const floatY = Math.sin(t * speed + p.phase) * p.amplitude * 0.02;
          const baseY = p.y + (prog * p.escapeY);
          const baseX = p.x + (prog * p.escapeX);
          return {
            ...p,
            x: baseX,
            y: baseY + floatY,
            opacity: p.opacity * (1 - prog),
          };
        })
      );
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [scrollProgress]);

  const clusterCentroids = useMemo(() => {
    return CLUSTERS.map((c, ci) => {
      const pts = pointsData.filter((p) => p.clusterIndex === ci);
      if (pts.length === 0) return c.center;
      const sx = pts.reduce((a, p) => a + p.x, 0) / pts.length;
      const sy = pts.reduce((a, p) => a + p.y, 0) / pts.length;
      return [sx, sy] as [number, number];
    });
  }, [pointsData]);

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = VIEW_WIDTH / rect.width;
    const scaleY = VIEW_HEIGHT / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    let nearestCluster: number | null = null;
    let minD = 60 * 60;
    clusterCentroids.forEach((cent, ci) => {
      const d = (x - cent[0]) ** 2 + (y - cent[1]) ** 2;
      if (d < minD) {
        minD = d;
        nearestCluster = ci;
      }
    });
    setHoveredCluster(nearestCluster);
  };

  const handleMouseLeave = () => {
    setHoveredCluster(null);
    setTooltip(null);
  };

  const effectiveFocusCluster = tooltip !== null
    ? CLUSTERS.findIndex((c) => c.name === tooltip.name)
    : hoveredCluster;
  const getPointOpacity = (clusterIndex: number, isHovered: boolean) => {
    if (isMobile) return animatedPoints.find((p) => p.clusterIndex === clusterIndex)?.opacity ?? 0.7;
    if (isHovered) return 1;
    if (effectiveFocusCluster !== null && effectiveFocusCluster !== -1 && effectiveFocusCluster !== clusterIndex) return 0.15;
    return animatedPoints.find((p) => p.clusterIndex === clusterIndex)?.opacity ?? 0.7;
  };

  return (
    <div
      ref={containerRef}
      className="absolute right-0 top-0 h-full w-full md:w-[55vw] md:min-h-[100vh]"
      style={{ minHeight: "100vh" }}
    >
      <svg
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        aria-label="UMAP skills landscape visualization"
      >
        {/* Connection lines — hide as scatter progresses */}
        {scrollProgress < 0.15 && (
          <g stroke="rgba(255,255,255,0.06)" strokeWidth="1" style={{ opacity: 1 - scrollProgress / 0.15 }}>
            {linesData.map((line, i) => (
              <line key={i} x1={line[0]} y1={line[1]} x2={line[2]} y2={line[3]} />
            ))}
          </g>
        )}

        {/* Points */}
        {animatedPoints.map((p) => {
          const isHovered = tooltip?.name === CLUSTERS[p.clusterIndex].name;
          const opacity = getPointOpacity(p.clusterIndex, isHovered);
          const r = isHovered ? p.radius * 2.5 : p.radius;
          return (
            <circle
              key={p.id}
              cx={p.x}
              cy={p.y}
              r={r}
              fill={p.color}
              opacity={opacity}
              style={{ transition: "r 0.2s ease, opacity 0.2s ease" }}
              onMouseEnter={() => !isMobile && setTooltip({ x: p.x, y: p.y, name: CLUSTERS[p.clusterIndex].name })}
              onMouseLeave={() => setTooltip((prev) => (prev?.name === CLUSTERS[p.clusterIndex].name ? null : prev))}
            />
          );
        })}

        {/* Cluster labels — fade when scattering */}
        {clusterCentroids.map((cent, ci) => (
          <text
            key={ci}
            x={cent[0]}
            y={cent[1]}
            textAnchor="middle"
            dominantBaseline="middle"
            className="select-none font-mono text-[0.65rem] uppercase tracking-[0.12em]"
            style={{ fill: CLUSTERS[ci].color, opacity: 0.7 * (1 - scrollProgress) }}
          >
            {CLUSTERS[ci].name}
          </text>
        ))}
      </svg>

      {/* HTML tooltip */}
      {!isMobile && tooltip && (
        <div
          className="pointer-events-none absolute z-10 rounded-[2px] border px-3 py-1.5 font-mono text-[0.7rem]"
          style={{
            left: `${(tooltip.x / VIEW_WIDTH) * 100}%`,
            top: `${(tooltip.y / VIEW_HEIGHT) * 100}%`,
            transform: "translate(-50%, -100%) translateY(-8px)",
            background: "rgba(27,29,49,0.9)",
            borderColor: "rgba(232,166,120,0.3)",
          }}
        >
          {tooltip.name}
        </div>
      )}

      {/* Label */}
      <p
        className="absolute bottom-2 right-2 font-mono text-[0.6rem]"
        style={{ color: "rgba(232,166,120,0.4)" }}
      >
        UMAP · Skills Landscape
      </p>
    </div>
  );
}
