import type { Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { translateProfile } from "../../../scripts/translate.mjs";
import { TRANSLATIONS } from "../../../scripts/translations/index.mjs";

const fixture = (name: string) =>
  readFileSync(fileURLToPath(new URL(`../fixtures/${name}`, import.meta.url)), "utf8");

const json = (body: unknown) => ({ status: 200, contentType: "application/json", body: JSON.stringify(body) });

export const LIVE_REPOS = [
  { name: "erp", html_url: "https://github.com/EmersonHoruss/erp", fork: false, stargazers_count: 5, forks_count: 1, language: "TypeScript", pushed_at: "2026-12-20T10:00:00Z" },
  { name: "CODEAD-backend", html_url: "https://github.com/EmersonHoruss/CODEAD-backend", fork: false, stargazers_count: 3, forks_count: 2, language: "Java", pushed_at: "2026-11-02T10:00:00Z" },
  { name: "forked-lib", html_url: "https://github.com/EmersonHoruss/forked-lib", fork: true, stargazers_count: 100, forks_count: 50, language: "Go", pushed_at: "2026-12-22T10:00:00Z" },
];

/** Serves the generated JSON from fixtures and fakes the GitHub REST API, so tests never hit the network. */
export async function mockData(page: Page, opts: { githubDown?: boolean; longDescription?: string; projectCount?: number; certificationCount?: number; mailDown?: boolean } = {}) {
  const profile = JSON.parse(fixture("profile.json"));
  if (opts.projectCount) {
    const { projects } = profile;
    profile.projects = Array.from({ length: opts.projectCount }, (_, i) => ({ ...projects[i % projects.length], id: `p${i}` }));
  }
  if (opts.certificationCount) {
    profile.certifications = Array.from({ length: opts.certificationCount }, (_, i) => ({
      title: `Certificate ${i + 1}`, issuer: "Issuer", kind: "Course", ...(i === 0 && { url: "https://example.com/verify" }),
    }));
  }
  if (opts.longDescription) profile.projects[0].description = opts.longDescription;
  // Other languages go through the real translations, with a CV of their own.
  await page.route("**/data/profile.*.json", (r) => {
    const language = r.request().url().match(/profile\.(\w+)\.json/)![1];
    if (language === "en") return r.fulfill(json(profile));
    const translated = translateProfile(profile, TRANSLATIONS[language as keyof typeof TRANSLATIONS]).profile;
    return r.fulfill(json({ ...translated, cv: profile.cv.replace("_EN", `_${language.toUpperCase()}`) }));
  });
  await page.route("**/data/stats.json", (r) => r.fulfill({ status: 200, contentType: "application/json", body: fixture("stats.json") }));
  await page.route("https://api.web3forms.com/**", (r) => r.fulfill(opts.mailDown ? { status: 500, body: "{}" } : json({ success: true })));
  await page.route("https://api.github.com/**", (r) => {
    if (opts.githubDown) return r.fulfill({ status: 403, body: "rate limited" });
    return r.fulfill(json(LIVE_REPOS));
  });
}
