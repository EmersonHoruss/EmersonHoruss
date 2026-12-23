import { useMemo, useState } from "react";
import { buildPeriods, type Stats, type StatsPeriod } from "@/entities/contribution";

/** Periods derived from the stats + the selected one ("All time" by default). */
export function useSelectedPeriod(stats: Stats) {
  const periods = useMemo(() => buildPeriods(stats), [stats]);
  const [key, setKey] = useState(periods[0].key);
  const selected: StatsPeriod = periods.find((p) => p.key === key) ?? periods[0];
  return { periods, selected, select: setKey };
}
