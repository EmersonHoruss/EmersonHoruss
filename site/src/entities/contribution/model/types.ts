// Shape of public/data/stats.json (written by scripts/generate.mjs).

export type Visibility = "public" | "private";
export type ByVisibility<T> = Record<Visibility, T>;

/** Language name -> weight (bytes of code overall, commits per month). */
export type LanguageWeights = Record<string, number>;

export interface Activity {
  commits: number;
  prs: number;
  /** Issues, reviews and new repositories. */
  other: number;
  stars: number;
  languages: LanguageWeights;
}

export interface MonthStats extends ByVisibility<Activity> {
  /** ISO month, e.g. "2026-03". */
  month: string;
}

export interface RepositoryTotals {
  repos: number;
  stars: number;
  languages: LanguageWeights;
}

export interface OverallStats extends ByVisibility<RepositoryTotals> {
  /** Years with any contribution. */
  years: number;
}

export interface Stats {
  /** ISO timestamp of the last data refresh. */
  updated: string;
  since: number;
  /** Fixed categorical color slot (0–7) per language; the rest fold into "Other". */
  languageSlots: Record<string, number>;
  overall: OverallStats;
  /** Every month from the first contribution to today, oldest first, without gaps. */
  months: MonthStats[];
}
