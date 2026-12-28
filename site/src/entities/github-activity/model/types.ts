/** Public GitHub activity, fetched live in the browser (public data only, no token). */
export interface GithubActivity {
  /** Most recently pushed public repository. */
  lastPush: { repo: string; url: string; at: string } | null;
}
