import { GITHUB_API_URL } from "@/shared/config";
import { fetchJson } from "@/shared/lib";
import type { GithubActivity } from "../model/types";

export interface GithubActivitySource {
  getActivity(user: string): Promise<GithubActivity>;
}

interface UserDto {
  public_repos: number;
  followers: number;
  following: number;
}

interface RepoDto {
  name: string;
  html_url: string;
  fork: boolean;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  pushed_at: string;
}

/**
 * GitHub REST API, unauthenticated (60 requests/hour per visitor IP).
 * Two requests per refresh: the user and their most recently pushed repositories.
 */
export class RestGithubActivitySource implements GithubActivitySource {
  constructor(private readonly apiUrl: string = GITHUB_API_URL) {}

  async getActivity(user: string): Promise<GithubActivity> {
    const headers = { Accept: "application/vnd.github+json" };
    const [u, repos] = await Promise.all([
      fetchJson<UserDto>(`${this.apiUrl}/users/${user}`, { headers }),
      fetchJson<RepoDto[]>(`${this.apiUrl}/users/${user}/repos?per_page=100&sort=pushed&type=owner`, { headers }),
    ]);
    return toActivity(u, repos);
  }
}

/** Pure mapping, exported for tests. */
export function toActivity(u: UserDto, repos: RepoDto[]): GithubActivity {
  const own = repos.filter((r) => !r.fork);
  const latest = [...own].sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))[0];
  const languageCount = new Map<string, number>();
  for (const r of own) if (r.language) languageCount.set(r.language, (languageCount.get(r.language) ?? 0) + 1);

  return {
    publicRepos: u.public_repos,
    followers: u.followers,
    following: u.following,
    stars: own.reduce((s, r) => s + r.stargazers_count, 0),
    forks: own.reduce((s, r) => s + r.forks_count, 0),
    lastPush: latest ? { repo: latest.name, url: latest.html_url, at: latest.pushed_at } : null,
    languages: [...languageCount].map(([name, n]) => ({ name, repos: n })).sort((a, b) => b.repos - a.repos),
    fetchedAt: new Date().toISOString(),
  };
}
