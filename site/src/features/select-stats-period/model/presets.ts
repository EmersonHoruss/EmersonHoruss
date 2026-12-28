import type { MonthRange } from "@/entities/contribution";

export interface PeriodPreset extends MonthRange {
  key: string;
  label: string;
  group: "Recent" | "Years";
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
    { key: "12m", label: "Last 12 months", group: "Recent", from: latest(monthsBefore(to, 11)), to },
    { key: "36m", label: "Last 3 years", group: "Recent", from: latest(monthsBefore(to, 35)), to },
    { key: "all", label: "All time", group: "Recent", from, to },
  ];
  const [first, last] = [from, to].map((m) => Number(m.slice(0, 4)));
  const years = Array.from({ length: last - first + 1 }, (_, i): PeriodPreset => {
    const year = String(last - i);
    return { key: year, label: year, group: "Years", from: latest(`${year}-01`), to: `${year}-12` < to ? `${year}-12` : to };
  });
  return [...recent, ...years];
}
