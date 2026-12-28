import { DateTime } from "luxon";
import { longMonth, shortMonth } from "@/shared/lib";
import type { LanguageShare, Stats, YearStats } from "./types";

export interface Tile {
  label: string;
  value: number;
}

export interface ChartPoint {
  /** Axis label ("Mar"). */
  label: string;
  /** Tooltip label ("March 2026"). */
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

/** One period per year, newest first. Years come from the data, so a new year appears on its own. */
export function buildPeriods(stats: Stats): StatsPeriod[] {
  return stats.years.map((y) => new YearPeriod(y, stats.updated));
}
