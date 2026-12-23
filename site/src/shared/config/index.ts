/** Vite's base URL: "/EmersonHoruss/" on GitHub Pages, "/" in development. */
export const BASE_URL = import.meta.env.BASE_URL;

/** GitHub account shown in the live stats. */
export const GITHUB_USER = "EmersonHoruss";

export const GITHUB_API_URL = "https://api.github.com";

/** Resolves a path from the JSON data (e.g. "assets/cv.pdf") against the base URL. */
export const assetUrl = (path: string): string => `${BASE_URL}${path.replace(/^\//, "")}`;
