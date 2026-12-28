import type { MonthRange } from "@/entities/contribution";

export interface PeriodPreset extends MonthRange {
  /** "12m", "36m", "all" or a year. */
  key: string;
  group: "recent" | "years";
}

/** "2026-12" minus 11 months -> "2026-01". */
function monthsBefore(month: string, count: number): string {
  const [year, m] = month.split("-").map(Number);
  const index = year * 12 + (m - 1) - count;
  return `${Math.floor(index / 12)}-${String((index % 12) + 1).padStart(2, "0")}`;
}

/** Shortcuts over the available months. A new year shows up on its own, and the list stays usable with decades of data. */
export function buildPresets({ from, to }: MonthRange): PeriodPreset[] {
  const latest = (start: string) => (start > from ? start : from);
  const recent: PeriodPreset[] = [
    { key: "12m", group: "recent", from: latest(monthsBefore(to, 11)), to },
    { key: "36m", group: "recent", from: latest(monthsBefore(to, 35)), to },
    { key: "all", group: "recent", from, to },
  ];
  const [first, last] = [from, to].map((m) => Number(m.slice(0, 4)));
  const years = Array.from({ length: last - first + 1 }, (_, i): PeriodPreset => {
    const year = String(last - i);
    return { key: year, group: "years", from: latest(`${year}-01`), to: `${year}-12` < to ? `${year}-12` : to };
  });
  return [...recent, ...years];
}
