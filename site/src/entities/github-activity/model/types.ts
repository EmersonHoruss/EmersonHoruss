/** Public GitHub activity, fetched live in the browser (public data only, no token). */
export interface GithubActivity {
  publicRepos: number;
  followers: number;
  following: number;
  /** Stars across public, non-fork repositories. */
  stars: number;
  forks: number;
  /** Most recently pushed public repository. */
  lastPush: { repo: string; url: string; at: string } | null;
  /** When this data was fetched (ISO). */
  fetchedAt: string;
}
