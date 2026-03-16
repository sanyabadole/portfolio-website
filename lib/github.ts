import type { GitHubRepo } from "./types";

const GITHUB_API = "https://api.github.com";

export async function fetchGitHubRepos(username: string): Promise<GitHubRepo[]> {
  if (!username || username.startsWith("[")) {
    return [];
  }
  try {
    const res = await fetch(
      `${GITHUB_API}/users/${username}/repos?sort=updated&per_page=100`,
      {
        next: { revalidate: 3600 }, // 1 hour cache
        headers: {
          Accept: "application/vnd.github.v3+json",
          "User-Agent": "Portfolio-Site",
        },
      }
    );
    if (!res.ok) {
      throw new Error(`GitHub API error: ${res.status}`);
    }
    const data = (await res.json()) as Array<{
      id: number;
      name: string;
      full_name: string;
      description: string | null;
      html_url: string;
      homepage: string | null;
      language: string | null;
      stargazers_count: number;
      forks_count: number;
      topics?: string[];
      updated_at: string;
      pushed_at?: string;
    }>;
    return data.map((repo) => ({
      id: repo.id,
      name: repo.name,
      full_name: repo.full_name,
      description: repo.description ?? null,
      html_url: repo.html_url,
      homepage: repo.homepage ?? null,
      language: repo.language ?? null,
      stargazers_count: repo.stargazers_count,
      forks_count: repo.forks_count,
      topics: repo.topics ?? [],
      updated_at: repo.updated_at,
      pushed_at: repo.pushed_at,
    }));
  } catch (e) {
    console.error("Failed to fetch GitHub repos:", e);
    return [];
  }
}
