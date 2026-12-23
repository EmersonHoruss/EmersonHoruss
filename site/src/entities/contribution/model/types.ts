// Shape of public/data/stats.json (written by scripts/generate.mjs).

export interface LanguageShare {
  name: string;
  pct: number;
  /** Fixed categorical color slot (0–7); absent for the folded "Other" entry. */
  slot?: number;
  other?: boolean;
  /** Number of repositories using the language (overall breakdown only). */
  repos?: number;
}

export interface MonthlyContributions {
  /** ISO month, e.g. "2026-03". */
  month: string;
  contributions: number;
}

export interface YearStats {
  year: number;
  contributions: number;
  commits: number;
  prs: number;
  issues: number;
  reviews: number;
  stars: number;
  months: MonthlyContributions[];
  languages: LanguageShare[];
}

export interface OverallStats {
  contributions: number;
  commits: number;
  prs: number;
  issues: number;
  stars: number;
  repos: number;
  privateRepos: number;
  years: number;
  languages: LanguageShare[];
}

export interface Stats {
  /** ISO timestamp of the last data refresh. */
  updated: string;
  since: number;
  overall: OverallStats;
  /** Newest first. */
  years: YearStats[];
}
