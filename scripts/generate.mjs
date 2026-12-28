#!/usr/bin/env node
// Builds the data of the web portfolio (site/public/data/*.json) and the files it links to (site/public/assets/).
// The README has its own script: readme.mjs.
//
//   GH_TOKEN=xxx node scripts/generate.mjs          -> real data from the GitHub GraphQL API
//   node scripts/generate.mjs --mock=data.json       -> saved/sample data, for previewing the design
//   node scripts/generate.mjs --static               -> only what needs no GitHub data

import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { renderIncoming } from "./incoming-art.mjs";
import {
  NAME, FULL_NAME, LOCATION, PHRASES, ABOUT, HERO, LINKS, SKILLS, INTERESTS, CV_FILES,
  PROJECTS, EXPERIENCE, EDUCATION, CERTIFICATIONS,
} from "./profile-data.mjs";
import { translateProfile } from "./translate.mjs";
import { TRANSLATIONS } from "./translations/index.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = join(ROOT, "site", "public");
const USER = process.env.GH_USER || "EmersonHoruss";
const TOKEN = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
const STATIC_ONLY = process.argv.includes("--static");
const MOCK = process.argv.find((a) => a.startsWith("--mock="))?.slice(7);

// Languages that are build noise rather than something you "use".
// Jupyter Notebook: GitHub counts the whole .ipynb file, saved outputs and images included, not just the code.
const EXCLUDED_LANGS = new Set(["Batchfile", "Procfile", "Dockerfile", "Makefile", "Jupyter Notebook"]);
const MAX_LANGS = 8; // categorical slots; the rest folds into "Other"

// ---------------------------------------------------------------- data

async function gql(query, variables, retries = 3) {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `bearer ${TOKEN}`, "Content-Type": "application/json", "User-Agent": "profile-stats" },
    body: JSON.stringify({ query, variables }),
  });
  // One request per month adds up: ride out GitHub's occasional 5xx instead of failing the whole run.
  if (res.status >= 500 && retries > 0) {
    await new Promise((r) => setTimeout(r, 2000));
    return gql(query, variables, retries - 1);
  }
  const json = await res.json();
  if (!res.ok || json.errors) throw new Error(`GraphQL: ${res.status} ${JSON.stringify(json.errors ?? json)}`);
  return json.data;
}

const LANG_FIELDS = `languages(first: 20, orderBy: {field: SIZE, direction: DESC}) { edges { size node { name } } }`;

async function fetchRepos() {
  const repos = [];
  let after = null;
  for (;;) {
    const d = await gql(
      `query($login: String!, $after: String) {
        user(login: $login) {
          repositories(first: 100, after: $after, ownerAffiliations: OWNER, isFork: false) {
            pageInfo { hasNextPage endCursor }
            nodes {
              nameWithOwner isPrivate stargazerCount
              stargazers(first: 100, orderBy: {field: STARRED_AT, direction: DESC}) { edges { starredAt } }
              ${LANG_FIELDS}
            }
          }
        }
      }`,
      { login: USER, after },
    );
    const page = d.user.repositories;
    repos.push(...page.nodes);
    if (!page.pageInfo.hasNextPage) break;
    after = page.pageInfo.endCursor;
  }
  return repos;
}

// One request per month: GitHub only splits contributions by repository (and so by visibility) for the whole
// range you ask for, not per day.
async function fetchMonth(month, now) {
  const [y, m] = month.split("-").map(Number);
  const from = new Date(Date.UTC(y, m - 1, 1));
  const to = new Date(Math.min(Date.UTC(y, m, 1) - 1000, now.getTime()));
  const byRepo = `contributions { totalCount } repository { isPrivate }`;
  const d = await gql(
    `query($login: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $login) {
        contributionsCollection(from: $from, to: $to) {
          totalCommitContributions totalPullRequestContributions totalIssueContributions
          contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } }
          commitContributionsByRepository(maxRepositories: 100) {
            contributions { totalCount }
            repository { isPrivate ${LANG_FIELDS} }
          }
          pullRequestContributionsByRepository(maxRepositories: 100) { ${byRepo} }
          issueContributionsByRepository(maxRepositories: 100) { ${byRepo} }
          pullRequestReviewContributionsByRepository(maxRepositories: 100) { ${byRepo} }
          repositoryContributions(first: 100) { nodes { repository { isPrivate } } }
        }
      }
    }`,
    { login: USER, from: from.toISOString(), to: to.toISOString() },
  );
  return d.user.contributionsCollection;
}

async function fetchAll() {
  const now = new Date();
  const base = await gql(
    `query($login: String!) { user(login: $login) { createdAt contributionsCollection { contributionYears } } }`,
    { login: USER },
  );
  const years = [...base.user.contributionsCollection.contributionYears].sort((a, b) => b - a);
  const repos = await fetchRepos();
  const perMonth = {};
  for (const month of monthsBetween(Math.min(...years), now)) {
    if (years.includes(Number(month.slice(0, 4)))) perMonth[month] = await fetchMonth(month, now);
  }
  return { now: now.toISOString(), createdAt: base.user.createdAt, years, repos, perMonth };
}

// ---------------------------------------------------------------- shaping

/** "2020-01", "2020-02", … up to the current month. */
function monthsBetween(firstYear, now) {
  const months = [];
  for (let y = firstYear; y <= now.getUTCFullYear(); y++)
    for (let m = 1; m <= (y === now.getUTCFullYear() ? now.getUTCMonth() + 1 : 12); m++)
      months.push(`${y}-${String(m).padStart(2, "0")}`);
  return months;
}

const VISIBILITIES = ["public", "private"];
const visibility = (repo) => (repo.isPrivate ? "private" : "public");
const addTo = (obj, key, n) => (obj[key] = (obj[key] || 0) + n);
const sumOf = (list, f) => list.reduce((s, x) => s + f(x), 0);

function langShares(languages) {
  const edges = languages.edges.filter((e) => !EXCLUDED_LANGS.has(e.node.name));
  const total = edges.reduce((s, e) => s + e.size, 0);
  return total ? edges.map((e) => [e.node.name, e.size / total]) : [];
}

// One month split by repository visibility. "other" = issues, reviews and new repositories.
function shapeMonth(month, c, repos) {
  const out = { month };
  for (const v of VISIBILITIES) {
    out[v] = {
      commits: 0, prs: 0, other: 0, languages: {},
      stars: sumOf(repos.filter((r) => visibility(r) === v), (r) => r.stargazers.edges.filter((e) => e.starredAt.startsWith(month)).length),
    };
  }
  if (!c) return out;

  const publicCount = (list) => sumOf(list.filter((r) => !r.repository.isPrivate), (r) => r.contributions.totalCount);
  const days = c.contributionCalendar.weeks.flatMap((w) => w.contributionDays).filter((d) => d.date.startsWith(month));
  const total = sumOf(days, (d) => d.contributionCount);

  out.public.commits = publicCount(c.commitContributionsByRepository);
  out.public.prs = publicCount(c.pullRequestContributionsByRepository);
  out.public.other = publicCount(c.issueContributionsByRepository) + publicCount(c.pullRequestReviewContributionsByRepository)
    + c.repositoryContributions.nodes.filter((n) => !n.repository.isPrivate).length;
  out.private.commits = c.totalCommitContributions - out.public.commits;
  out.private.prs = c.totalPullRequestContributions - out.public.prs;
  // Whatever is left of the calendar total, including work in repositories the token cannot open (GitHub only gives its count).
  const counted = c.totalCommitContributions + c.totalPullRequestContributions + out.public.other;
  out.private.other = Math.max(0, total - counted);

  // Languages: each repo's language mix weighted by your commits to it that month.
  for (const r of c.commitContributionsByRepository)
    for (const [name, share] of langShares(r.repository.languages))
      addTo(out[visibility(r.repository)].languages, name, share * r.contributions.totalCount);
  return out;
}

const contributionsOf = (a) => a.commits + a.prs + a.other;
const bothOf = (m, f) => f(m.public) + f(m.private);

function summarize(raw) {
  const now = new Date(raw.now);
  const months = monthsBetween(Math.min(...raw.years), now).map((m) => shapeMonth(m, raw.perMonth[m], raw.repos));

  const years = raw.years.map((year) => {
    const own = months.filter((m) => m.month.startsWith(String(year)));
    const langs = {};
    for (const m of own) for (const v of VISIBILITIES) for (const [name, w] of Object.entries(m[v].languages)) addTo(langs, name, w);
    return { year, contributions: sumOf(own, (m) => bothOf(m, contributionsOf)), langs };
  });

  // Overall languages: code size across all your own (non-fork) repos.
  const overallLangs = {};
  const langsBy = { public: {}, private: {} };
  for (const r of raw.repos)
    for (const e of r.languages.edges)
      if (!EXCLUDED_LANGS.has(e.node.name)) {
        addTo(overallLangs, e.node.name, e.size);
        addTo(langsBy[visibility(r)], e.node.name, e.size);
      }

  const privateRepos = raw.repos.filter((r) => r.isPrivate);
  const stars = sumOf(raw.repos, (r) => r.stargazerCount);
  const privateStars = sumOf(privateRepos, (r) => r.stargazerCount);
  return {
    now,
    since: new Date(raw.createdAt).getUTCFullYear(),
    months,
    years,
    byVisibility: {
      public: { repos: raw.repos.length - privateRepos.length, stars: stars - privateStars, languages: langsBy.public },
      private: { repos: privateRepos.length, stars: privateStars, languages: langsBy.private },
    },
    overallLangs,
  };
}

// A language keeps the same color in every chart (color follows the entity, not its rank).
function buildColorMap(s) {
  const ranked = (obj) => Object.entries(obj).sort((a, b) => b[1] - a[1]).map(([k]) => k);
  // Overall top languages get the first slots; per-year leaders are guaranteed a slot too.
  const overallTop = ranked(s.overallLangs);
  const priority = [...new Set([...overallTop.slice(0, 5), ...s.years.flatMap((y) => ranked(y.langs).slice(0, 3)), ...overallTop])];
  const map = {};
  priority.slice(0, MAX_LANGS).forEach((l, i) => (map[l] = i));
  return map;
}

// ---------------------------------------------------------------- main

async function writeAll(dir, files) {
  for (const [name, body] of Object.entries(files)) {
    await mkdir(dirname(join(dir, name)), { recursive: true });
    await writeFile(join(dir, name), body);
  }
}

// GitHub repositories a visitor cannot open. Checked without a token on purpose: GitHub answers 404 for a private
// repository, as it does for them. A timeout or a rate limit says nothing, so the link stays normal.
async function findPrivateRepos(urls) {
  const checks = urls.filter((url) => new URL(url).hostname === "github.com").map(async (url) => {
    try {
      const res = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(10_000) });
      return res.status === 404 ? url : null;
    } catch {
      return null;
    }
  });
  return (await Promise.all(checks)).filter(Boolean);
}

// Web portfolio data (site/data/*.json) + the files it links to (site/assets/).
async function writeSiteProfile() {
  const assets = join(SITE, "assets");
  await mkdir(join(assets, "projects"), { recursive: true });
  for (const p of PROJECTS) {
    if (p.photo !== "incoming") await copyFile(join(ROOT, "assets", "generated", "projects", p.photo), join(assets, "projects", p.photo));
  }
  await mkdir(join(assets, "certificates"), { recursive: true });
  for (const { image } of CERTIFICATIONS) {
    if (image) await copyFile(join(ROOT, "assets", "certificates", image), join(assets, "certificates", image));
  }
  await writeFile(join(assets, "projects", "incoming.svg"), renderIncoming());
  for (const file of Object.values(CV_FILES)) await copyFile(join(ROOT, file), join(assets, basename(file)));
  const privateRepos = await findPrivateRepos(PROJECTS.flatMap((p) => (p.links ?? []).map(([, url]) => url)));
  if (privateRepos.length) console.warn(`Private (or deleted) repositories linked from projects:\n  ${privateRepos.join("\n  ")}`);
  const profile = {
    name: NAME, fullName: FULL_NAME, location: LOCATION, phrases: PHRASES, about: ABOUT, hero: HERO, links: LINKS,
    cv: `assets/${basename(CV_FILES.en)}`, skills: SKILLS, interests: INTERESTS,
    projects: PROJECTS.map((p) => ({
      ...p,
      photo: `assets/projects/${p.photo === "incoming" ? "incoming.svg" : p.photo}`,
      privateLinks: (p.links ?? []).map(([, url]) => url).filter((url) => privateRepos.includes(url)),
    })),
    experience: EXPERIENCE, education: EDUCATION,
    certifications: CERTIFICATIONS.map((c) => ({ ...c, ...(c.image && { image: `assets/certificates/${c.image}` }) })),
  };
  const files = { "data/profile.en.json": profile };
  for (const [language, translation] of Object.entries(TRANSLATIONS)) {
    const { profile: translated, missing } = translateProfile(profile, translation);
    if (missing.length) console.warn(`Still in English in "${language}" (add them to scripts/translations/${language}.mjs):\n  ${missing.join("\n  ")}`);
    files[`data/profile.${language}.json`] = { ...translated, cv: `assets/${basename(CV_FILES[language] ?? CV_FILES.en)}` };
  }
  await writeAll(SITE, Object.fromEntries(Object.entries(files).map(([path, data]) => [path, JSON.stringify(data, null, 2)])));
}

// Months go out as raw counts, so the site can add up any range. Dates are ISO strings; the front end formats them (Luxon).
// Only totals leave this script: never the name of a private repository.
function siteStats(s, colorMap) {
  const round = (langs) => Object.fromEntries(Object.entries(langs).map(([name, w]) => [name, Math.round(w * 100) / 100]));
  const first = s.months.findIndex((m) => bothOf(m, (a) => contributionsOf(a) + a.stars) > 0);
  return {
    updated: s.now.toISOString(),
    since: s.since,
    languageSlots: colorMap,
    overall: { years: s.years.length, ...s.byVisibility },
    months: s.months.slice(Math.max(first, 0)).map((m) => ({
      month: m.month,
      ...Object.fromEntries(VISIBILITIES.map((v) => [v, { ...m[v], languages: round(m[v].languages) }])),
    })),
  };
}

async function main() {
  // 1. The profile needs no GitHub data: always written, even if the API call below fails.
  await writeSiteProfile();
  console.log("Wrote site/public/data/profile.*.json.");
  if (STATIC_ONLY) return;

  // 2. Stats from the GitHub API.
  let raw;
  if (MOCK) raw = JSON.parse(await readFile(MOCK, "utf8"));
  else {
    if (!TOKEN) throw new Error("Set GH_TOKEN (or run with --mock=file.json or --static).");
    raw = await fetchAll();
  }
  const s = summarize(raw);
  await writeAll(SITE, { "data/stats.json": JSON.stringify(siteStats(s, buildColorMap(s))) });
  console.log(`Wrote site/public/data/stats.json (${s.years.map((y) => y.year).join(", ")}).`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
