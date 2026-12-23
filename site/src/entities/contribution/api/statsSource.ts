import { BASE_URL } from "@/shared/config";
import { fetchJson } from "@/shared/lib";
import type { Stats } from "../model/types";

/** Daily snapshot of GitHub stats (private contributions included). */
export interface StatsSource {
  /** Resolves to null when stats have not been generated yet. */
  getStats(): Promise<Stats | null>;
}

/** Reads public/data/stats.json, written daily by the GitHub Action. */
export class JsonStatsSource implements StatsSource {
  constructor(private readonly baseUrl: string = BASE_URL) {}

  async getStats(): Promise<Stats | null> {
    try {
      return await fetchJson<Stats>(`${this.baseUrl}data/stats.json`, { cache: "no-cache" });
    } catch {
      return null;
    }
  }
}
