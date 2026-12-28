import { GITHUB_API_URL } from "@/shared/config";
import { fetchJson } from "@/shared/lib";
import type { GithubActivity } from "../model/types";

export interface GithubActivitySource {
  getActivity(user: string): Promise<GithubActivity>;
}

interface RepoDto {
  name: string;
  html_url: string;
  fork: boolean;
  pushed_at: string;
}

/**
 * GitHub REST API, unauthenticated (60 requests/hour per visitor IP).
 * One request per refresh: the most recently pushed repositories.
 */
export class RestGithubActivitySource implements GithubActivitySource {
  constructor(private readonly apiUrl: string = GITHUB_API_URL) {}

  async getActivity(user: string): Promise<GithubActivity> {
    const headers = { Accept: "application/vnd.github+json" };
    const repos = await fetchJson<RepoDto[]>(`${this.apiUrl}/users/${user}/repos?per_page=100&sort=pushed&type=owner`, { headers });
    return toActivity(repos);
  }
}

/** Pure mapping, exported for tests. */
export function toActivity(repos: RepoDto[]): GithubActivity {
  const own = repos.filter((r) => !r.fork);
  const latest = [...own].sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))[0];

  return {
    lastPush: latest ? { repo: latest.name, url: latest.html_url, at: latest.pushed_at } : null,
  };
}
