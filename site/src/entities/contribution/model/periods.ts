import { DateTime } from "luxon";
import { longMonth, shortMonth } from "@/shared/lib";
import type { LanguageShare, Stats, YearStats } from "./types";

export interface Tile {
  label: string;
  value: number;
}

export interface ChartPoint {
  /** Axis label ("2025", "Mar"). */
  label: string;
  /** Tooltip label ("2025", "March 2026"). */
  title: string;
  contributions: number;
}

/**
 * One selectable period of the stats section. The view renders any implementation the same way,
 * so new kinds of period (e.g. "last 12 months") plug in without touching the UI (open/closed).
 */
export interface StatsPeriod {
  readonly key: string;
  readonly label: string;
  tiles(): Tile[];
  chartTitle(): string;
  chartNote(): string;
  chart(): ChartPoint[];
  languagesNote(): string;
  languages(): LanguageShare[];
}

export class AllTimePeriod implements StatsPeriod {
  readonly key = "all";
  readonly label = "All time";

  constructor(private readonly stats: Stats) {}

  tiles(): Tile[] {
    const o = this.stats.overall;
    return [
      { label: "Contributions", value: o.contributions },
      { label: "Commits", value: o.commits },
      { label: "Pull requests", value: o.prs },
      { label: "Issues", value: o.issues },
      { label: "Stars", value: o.stars },
      { label: "Years active", value: o.years },
    ];
  }

  chartTitle = () => "Contributions per year";
  chartNote = () => `since ${this.stats.since}`;

  chart(): ChartPoint[] {
    return [...this.stats.years].reverse().map((y) => ({ label: String(y.year), title: String(y.year), contributions: y.contributions }));
  }

  languagesNote = () => `by code size · ${this.stats.overall.repos} repositories`;
  languages = () => this.stats.overall.languages;
}

export class YearPeriod implements StatsPeriod {
  readonly key: string;
  readonly label: string;

  constructor(private readonly year: YearStats, private readonly updated: string) {
    this.key = String(year.year);
    this.label = String(year.year);
  }

  private get isCurrent(): boolean {
    return DateTime.fromISO(this.updated, { zone: "utc" }).year === this.year.year;
  }

  tiles(): Tile[] {
    const y = this.year;
    return [
      { label: "Contributions", value: y.contributions },
      { label: "Commits", value: y.commits },
      { label: "Pull requests", value: y.prs },
      { label: "Issues", value: y.issues },
      { label: "Stars earned", value: y.stars },
    ];
  }

  chartTitle = () => "Contributions per month";
  chartNote = () => (this.isCurrent ? `${this.year.year} · to date` : String(this.year.year));

  chart(): ChartPoint[] {
    return this.year.months.map((m) => ({ label: shortMonth(m.month), title: longMonth(m.month), contributions: m.contributions }));
  }

  languagesNote = () => "weighted by commits that year";
  languages = () => this.year.languages;
}

/** "All time" first, then each year newest → oldest. Years come from the data, so a new year appears on its own. */
export function buildPeriods(stats: Stats): StatsPeriod[] {
  return [new AllTimePeriod(stats), ...stats.years.map((y) => new YearPeriod(y, stats.updated))];
}
