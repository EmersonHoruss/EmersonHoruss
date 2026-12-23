import { createSourceContext, useAsync } from "@/shared/lib";
import type { StatsSource } from "../api/statsSource";
import type { Stats } from "./types";

export const [StatsSourceProvider, useStatsSource] = createSourceContext<StatsSource>("StatsSource");

export function useStats() {
  const source = useStatsSource();
  return useAsync<Stats | null>(() => source.getStats(), [source]);
}
