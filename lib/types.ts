export interface GitHubRepo {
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
}

export interface TimelineEntry {
  type: "work" | "education";
  title: string;
  organization: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string[];
  logo: string;
}

export interface Publication {
  title: string;
  venue: string;
  date: string;
  authors: string;
  abstract: string;
  link: string;
  linkLabel: string;
}

export interface SkillTool {
  name: string;
  icon: string;
  level: number;
}

export interface SkillDomain {
  domain: string;
  tools: SkillTool[];
}

export interface RadarDataPoint {
  subject: string;
  value: number;
  fullMark: number;
}
