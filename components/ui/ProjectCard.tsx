"use client";

import { motion } from "framer-motion";
import { Star, GitFork, ExternalLink, Github } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import type { GitHubRepo } from "@/lib/types";

interface ProjectCardProps {
  repo: GitHubRepo;
  featured?: boolean;
  index?: number;
}

function formatRepoName(name: string): string {
  return name
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function formatDate(dateStr: string): string {
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  } catch {
    return "";
  }
}

export function ProjectCard({ repo, featured, index = 0 }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
    >
      <Card
        className="project-card group relative h-full flex flex-col overflow-hidden border border-blush/10 transition-all duration-300 hover:border-amber/40"
        style={{
          background: "linear-gradient(145deg, rgba(68,23,72,0.6) 0%, rgba(27,29,49,0.8) 100%)",
          borderRadius: "2px",
        }}
      >
        <div className="absolute left-0 right-0 top-0 h-0.5 bg-amber transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(232,166,120,0.5)] group-hover:bg-amber" />
        <CardHeader className="flex flex-row items-start justify-between gap-2 pt-5">
          <div className="min-w-0 flex-1">
            <CardTitle className="flex flex-wrap items-center gap-2 font-sans text-[1.1rem] font-medium text-offwhite transition-colors group-hover:text-amber">
              {formatRepoName(repo.name)}
              {featured && (
                <span className="rounded-full border border-amber/30 bg-amber/10 px-2 py-0.5 font-mono text-[0.75rem] tracking-wider text-amber">
                  Featured
                </span>
              )}
            </CardTitle>
            <CardDescription className="mt-1 line-clamp-2 font-sans font-light text-offwhite/75">
              {repo.description || "No description available"}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="flex-1 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            {repo.language && (
              <span className="rounded-full border border-amber/30 bg-amber/10 px-2 py-0.5 font-mono text-[0.75rem] tracking-[0.1em] text-amber">
                {repo.language}
              </span>
            )}
            {repo.topics?.slice(0, 4).map((topic) => (
              <span
                key={topic}
                className="rounded-full border border-amber/30 bg-amber/10 px-2 py-0.5 font-mono text-[0.75rem] tracking-[0.1em] text-amber"
              >
                {topic}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-4 font-sans text-sm font-light text-offwhite/60">
            <span className="flex items-center gap-1">
              <Star className="h-4 w-4" />
              {repo.stargazers_count}
            </span>
            <span className="flex items-center gap-1">
              <GitFork className="h-4 w-4" />
              {repo.forks_count}
            </span>
            <span>Updated {formatDate(repo.updated_at)}</span>
          </div>
        </CardContent>
        <CardFooter className="flex flex-wrap gap-2 border-t border-blush/10 pt-4">
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-[2px] border border-blush/30 px-4 py-2 font-sans text-[0.8rem] font-medium uppercase tracking-wider text-blush/90 transition-colors hover:border-amber hover:text-amber"
          >
            <Github className="mr-1.5 h-4 w-4" />
            View Code
          </a>
          {repo.homepage && (
            <a
              href={repo.homepage}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-[2px] px-4 py-2 font-sans text-[0.8rem] font-medium uppercase tracking-wider text-white transition-opacity hover:opacity-90"
              style={{
                background: "linear-gradient(135deg, #903249, #E8A678)",
                boxShadow: "0 4px 24px rgba(232,166,120,0.25)",
              }}
            >
              <ExternalLink className="mr-1.5 h-4 w-4" />
              Live Demo
            </a>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  );
}
