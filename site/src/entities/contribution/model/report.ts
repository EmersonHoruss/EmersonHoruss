import { longMonth, shortMonth } from "@/shared/lib";
import type { Activity, ByVisibility, LanguageWeights, MonthStats, Stats, Visibility } from "./types";

export const VISIBILITIES: readonly Visibility[] = ["public", "private"];

/** Inclusive range of ISO months. ISO months sort alphabetically, so plain string comparison works. */
export interface MonthRange {
  from: string;
  to: string;
}

export interface Counts {
  contributions: number;
  commits: number;
  prs: number;
  other: number;
  stars: number;
}

export interface ChartPoint extends ByVisibility<Counts> {
  /** Axis label ("Mar", "Mar 24", "2024"). */
  label: string;
  /** Tooltip label ("March 2026", "2024"). */
  title: string;
}

/** Share of code per visibility, in percent. */
export interface LanguageRow extends ByVisibility<number> {
  name: string;
  /** Absent for the folded "Other" entry. */
  slot?: number;
}

export interface PeriodReport {
  totals: ByVisibility<Counts>;
  chart: ChartPoint[];
  chartUnit: "month" | "year";
  languages: LanguageRow[];
}

/** Longer ranges are drawn per year: more monthly bars than this are too thin to read. */
const MAX_MONTHLY_BARS = 36;
/** Languages below this share (in both public and private code) fold into "Other". */
const MIN_LANGUAGE_PCT = 0.5;

const sum = (values: number[]): number => values.reduce((a, b) => a + b, 0);

function countsOf(activities: Activity[]): Counts {
  const total = (key: "commits" | "prs" | "other" | "stars") => sum(activities.map((a) => a[key]));
  const [commits, prs, other] = [total("commits"), total("prs"), total("other")];
  return { contributions: commits + prs + other, commits, prs, other, stars: total("stars") };
}

const totalsOf = (months: MonthStats[]): ByVisibility<Counts> => ({
  public: countsOf(months.map((m) => m.public)),
  private: countsOf(months.map((m) => m.private)),
});

function addWeights(all: LanguageWeights[]): LanguageWeights {
  const result: LanguageWeights = {};
  for (const weights of all) for (const [name, w] of Object.entries(weights)) result[name] = (result[name] ?? 0) + w;
  return result;
}

/** Percentages within public and within private code, most used first, "Other" last. */
export function languageRows(weights: ByVisibility<LanguageWeights>, slots: Record<string, number>): LanguageRow[] {
  const total = { public: sum(Object.values(weights.public)), private: sum(Object.values(weights.private)) };
  const pct = (name: string, v: Visibility) => (total[v] ? ((weights[v][name] ?? 0) / total[v]) * 100 : 0);
  const combined = addWeights([weights.public, weights.private]);

  const rows: LanguageRow[] = Object.keys(combined)
    .sort((a, b) => combined[b] - combined[a])
    .map((name) => ({ name, slot: slots[name], public: pct(name, "public"), private: pct(name, "private") }));
  const isShown = (r: LanguageRow) => r.slot !== undefined && Math.max(r.public, r.private) >= MIN_LANGUAGE_PCT;
  const folded = rows.filter((r) => !isShown(r));
  const other: LanguageRow = {
    name: "Other", public: sum(folded.map((r) => r.public)), private: sum(folded.map((r) => r.private)),
  };
  return [...rows.filter(isShown), ...(Math.max(other.public, other.private) >= 0.05 ? [other] : [])];
}

function yearlyChart(months: MonthStats[]): ChartPoint[] {
  const years = [...new Set(months.map((m) => m.month.slice(0, 4)))];
  return years.map((year) => ({ label: year, title: year, ...totalsOf(months.filter((m) => m.month.startsWith(year))) }));
}

function monthlyChart(months: MonthStats[]): ChartPoint[] {
  const withYear = months.length > 12;
  return months.map((m) => ({
    label: withYear ? `${shortMonth(m.month)} ${m.month.slice(2, 4)}` : shortMonth(m.month),
    title: longMonth(m.month),
    ...totalsOf([m]),
  }));
}

/** Adds up any range of months. */
export function reportFor(stats: Stats, { from, to }: MonthRange): PeriodReport {
  const months = stats.months.filter((m) => m.month >= from && m.month <= to);
  const chartUnit = months.length > MAX_MONTHLY_BARS ? "year" : "month";
  return {
    totals: totalsOf(months),
    chart: chartUnit === "year" ? yearlyChart(months) : monthlyChart(months),
    chartUnit,
    languages: languageRows(
      { public: addWeights(months.map((m) => m.public.languages)), private: addWeights(months.map((m) => m.private.languages)) },
      stats.languageSlots,
    ),
  };
}

/** Everything the data covers, or null when there is no activity yet. */
export const fullRange = (stats: Stats): MonthRange | null =>
  stats.months.length ? { from: stats.months[0].month, to: stats.months[stats.months.length - 1].month } : null;
