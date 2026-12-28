#!/usr/bin/env node
// Builds everything data-driven for the profile:
//   - the web portfolio data (site/public/data/*.json) and the files it links to (site/public/assets/)
//   - the README cover: themed SVG cards (dark + light) and the sections between <!-- X:START/END --> markers
//
//   GH_TOKEN=xxx node scripts/generate.mjs          -> real data from the GitHub GraphQL API
//   node scripts/generate.mjs --mock=data.json       -> saved/sample data, for previewing the design
//   node scripts/generate.mjs --static               -> only what needs no GitHub data

import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { renderHello, renderIncoming, renderProjects, BLANK } from "./static-assets.mjs";
import {
  NAME, FULL_NAME, LOCATION, PHRASES, ABOUT, HERO, LINKS, SKILLS, INTERESTS, CV_FILES, SITE_URL,
  PROJECTS, EXPERIENCE, EDUCATION, CERTIFICATIONS,
} from "./profile-data.mjs";
import { translateProfile } from "./translate.mjs";
import { TRANSLATIONS } from "./translations/index.mjs";
import { THEMES, FONT, esc, fmt } from "./theme.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "assets", "generated");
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
  const out = { month, issues: c?.totalIssueContributions ?? 0 };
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
    overall: {
      contributions: sumOf(months, (m) => bothOf(m, contributionsOf)),
      commits: sumOf(months, (m) => bothOf(m, (a) => a.commits)),
      prs: sumOf(months, (m) => bothOf(m, (a) => a.prs)),
      issues: sumOf(months, (m) => m.issues),
      stars,
      repos: raw.repos.length,
      privateRepos: privateRepos.length,
    },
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

// ---------------------------------------------------------------- svg pieces

const W = 520;
const PAD = 24;

function frame(t, h, body, label) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${h}" viewBox="0 0 ${W} ${h}" role="img" aria-label="${esc(label)}">
<title>${esc(label)}</title>
<style>
  text { font-family: ${FONT}; }
  .h { font-size: 18px; font-weight: 700; fill: ${t.text}; }
  .acc { fill: ${t.accent}; }
  .sub { font-size: 14px; fill: ${t.muted}; }
  .val { font-size: 24px; font-weight: 700; fill: ${t.text}; font-variant-numeric: tabular-nums; }
  .lbl { font-size: 14px; fill: ${t.muted}; letter-spacing: .02em; }
  .ax { font-size: 13px; fill: ${t.muted}; }
  .num { font-size: 13px; font-weight: 600; fill: ${t.text}; font-variant-numeric: tabular-nums; }
  .lg { font-size: 15px; fill: ${t.text}; }
  .pct { font-size: 15px; fill: ${t.muted}; font-variant-numeric: tabular-nums; }
</style>
<rect x="0.5" y="0.5" width="${W - 1}" height="${h - 1}" rx="12" fill="${t.surface}" stroke="${t.border}"/>
${body}
</svg>`;
}

function header(t, title, accentWord, right) {
  return `<text x="${PAD}" y="38" class="h"><tspan class="acc">${esc(accentWord)}</tspan> ${esc(title)}</text>
<text x="${W - PAD}" y="38" class="sub" text-anchor="end">${right}</text>`;
}

function tiles(t, items, y, cols) {
  const gap = 12;
  const tw = (W - 2 * PAD - gap * (cols - 1)) / cols;
  const th = 68;
  return items
    .map(([label, value], i) => {
      const x = PAD + (i % cols) * (tw + gap);
      const ty = y + Math.floor(i / cols) * (th + gap);
      return `<g>
  <rect x="${x}" y="${ty}" width="${tw}" height="${th}" rx="8" fill="${t.tile}" stroke="${t.border}"/>
  <rect x="${x + 12}" y="${ty + 14}" width="14" height="3" rx="1.5" fill="${t.accent}"/>
  <text x="${x + 12}" y="${ty + 44}" class="val">${fmt(value)}</text>
  <text x="${x + 12}" y="${ty + 61}" class="lbl">${esc(label)}</text>
</g>`;
    })
    .join("\n");
}

// Rounded-top bar anchored to the baseline.
function bar(x, base, w, h, r = 4) {
  if (h <= 0) return "";
  r = Math.min(r, h, w / 2);
  return `M${x},${base} V${base - h + r} Q${x},${base - h} ${x + r},${base - h} H${x + w - r} Q${x + w},${base - h} ${x + w},${base - h + r} V${base} Z`;
}

function columnChart(t, values, labels, { top, height, highlight }) {
  const base = top + height;
  const slot = (W - 2 * PAD) / values.length;
  const bw = Math.min(28, slot * 0.6);
  const max = Math.max(1, ...values);
  const peak = values.indexOf(Math.max(...values));
  let out = `<line x1="${PAD}" x2="${W - PAD}" y1="${base + 0.5}" y2="${base + 0.5}" stroke="${t.border}"/>`;
  values.forEach((v, i) => {
    const cx = PAD + slot * i + slot / 2;
    const h = v === null ? 0 : Math.max(v > 0 ? 3 : 0, (v / max) * (height - 18));
    const color = highlight?.(i) ? t.accent : t.accentSoft;
    if (h) out += `\n<path d="${bar(cx - bw / 2, base, bw, h)}" fill="${color}"/>`;
    out += `\n<text x="${cx}" y="${base + 16}" class="ax" text-anchor="middle">${esc(labels[i])}</text>`;
    if (v && (i === peak || highlight?.(i))) out += `\n<text x="${cx}" y="${base - h - 6}" class="num" text-anchor="middle">${fmt(v)}</text>`;
  });
  return out;
}

// ---------------------------------------------------------------- cards

function overviewCard(t, s) {
  const o = s.overall;
  const yrs = [...s.years].reverse();
  const body = [
    header(t, "on GitHub", "All-time", `since ${s.since} · ${o.repos} repositories (${o.privateRepos} private)`),
    tiles(t, [["Contributions", o.contributions], ["Commits", o.commits], ["Pull requests", o.prs], ["Issues", o.issues], ["Stars", o.stars], ["Years active", s.years.length]], 60, 3),
    `<text x="${PAD}" y="248" class="lbl">Contributions per year</text>`,
    columnChart(t, yrs.map((y) => y.contributions), yrs.map((y) => String(y.year)), {
      top: 258, height: 96, highlight: (i) => i === yrs.length - 1,
    }),
  ].join("\n");
  return frame(t, 384, body, `All-time: ${o.contributions} contributions, ${o.commits} commits, ${o.prs} pull requests, ${o.stars} stars`);
}

// Percentages per language; anything without a color slot (or < 0.5%) folds into "Other".
// Each entry carries `slot` (its fixed categorical color index) or `other: true`.
function langBreakdown(langs, colorMap) {
  const total = Object.values(langs).reduce((a, b) => a + b, 0);
  const items = Object.entries(langs).map(([name, v]) => ({ name, pct: total ? (v / total) * 100 : 0 }))
    .sort((a, b) => b.pct - a.pct);
  const shown = items.filter((l) => l.name in colorMap && l.pct >= 0.5).slice(0, MAX_LANGS)
    .map((l) => ({ ...l, slot: colorMap[l.name] }));
  const otherPct = 100 - shown.reduce((s, l) => s + l.pct, 0);
  if (total && otherPct >= 0.05) shown.push({ name: "Other", pct: otherPct, other: true });
  return shown.map((l) => ({ ...l, pct: Math.round(l.pct * 10) / 10 }));
}

function langCard(t, title, accentWord, note, langs, colorMap) {
  const shown = langBreakdown(langs, colorMap);
  const color = (l) => (l.other ? t.other : t.series[l.slot]);

  const bw = W - 2 * PAD;
  let x = PAD;
  let segs = "";
  if (!shown.length) segs = `<text x="${PAD}" y="74" class="sub">No code pushed this year.</text>`;
  shown.forEach((l, i) => {
    const w = (l.pct / 100) * bw;
    const gap = i < shown.length - 1 ? 2 : 0;
    if (w - gap > 0.5) segs += `<rect x="${x.toFixed(2)}" y="62" width="${(w - gap).toFixed(2)}" height="12" fill="${color(l)}"><title>${esc(l.name)} ${l.pct.toFixed(1)}%</title></rect>`;
    x += w;
  });

  const rows = Math.ceil(shown.length / 2);
  const colW = bw / 2;
  const legend = shown
    .map((l, i) => {
      const cx = PAD + Math.floor(i / rows) * (colW + 0);
      const cy = 108 + (i % rows) * 28;
      return `<g>
  <circle cx="${cx + 5}" cy="${cy - 5}" r="6" fill="${color(l)}"/>
  <text x="${cx + 18}" y="${cy}" class="lg">${esc(l.name)}</text>
  <text x="${cx + colW - 16}" y="${cy}" class="pct" text-anchor="end">${l.pct.toFixed(1)}%</text>
</g>`;
    })
    .join("\n");

  const h = 108 + rows * 28 + 6;
  const body = [
    header(t, title, accentWord, esc(note)),
    `<defs><clipPath id="bar"><rect x="${PAD}" y="62" width="${bw}" height="12" rx="6"/></clipPath></defs>`,
    `<g clip-path="url(#bar)">${segs}</g>`,
    legend,
  ].join("\n");
  const label = `${accentWord} ${title}: ` + shown.map((l) => `${l.name} ${l.pct.toFixed(1)}%`).join(", ");
  return frame(t, Math.max(h, 120), body, label);
}

// ---------------------------------------------------------------- readme section

function picture(name, alt) {
  const p = `./assets/generated/${name}`;
  return `<picture>
  <source media="(prefers-color-scheme: dark)" srcset="${p}-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="${p}-light.svg">
  <img alt="${esc(alt)}" src="${p}-light.svg" width="640">
</picture>`;
}

function statsSection(s) {
  return [
    `<p align="center">`,
    picture("overview", "All-time GitHub stats"),
    picture("languages-all", "Most used languages overall"),
    `</p>`,
    "",
    `<p align="center"><a href="${SITE_URL}#stats"><b>📅 See my stats year by year →</b></a><br>`,
    `<sub>Auto-updated daily · last update ${s.now.toISOString().slice(0, 10)} · includes private contributions</sub></p>`,
  ].join("\n");
}

function experienceSection() {
  const rows = EXPERIENCE.map((e) => `- **${e.role}** · ${e.company}${e.type ? ` (${e.type})` : ""} · <sub>${e.dates.replace("—", "–")}</sub>`);
  const edu = EDUCATION.map((e) => `- **${e.title}** · ${e.school} · <sub>${e.dates.replace("—", "–")}</sub>`);
  return [
    "**💼 Experience**",
    "",
    ...rows,
    "",
    "**🎓 Education**",
    "",
    ...edu,
    "",
    `<p align="center"><a href="${SITE_URL}#experience"><b>View full experience in my portfolio →</b></a></p>`,
  ].join("\n");
}

// ---------------------------------------------------------------- projects section

// Desktop: loose cards side by side (they wrap to one per row on narrow screens).
// Mobile (<768px): the first card becomes an auto-playing carousel of all projects and the others collapse to 1px.
function projectCard(p, i) {
  const base = "./assets/generated/projects";
  const mobile = (mode) => (i === 0 ? `${base}/carousel-${mode}.svg` : `${base}/blank.svg`);
  const pic = `<picture>
  <source media="(max-width: 767px) and (prefers-color-scheme: dark)" srcset="${mobile("dark")}">
  <source media="(max-width: 767px)" srcset="${mobile("light")}">
  <source media="(prefers-color-scheme: dark)" srcset="${base}/card-${p.id}-dark.svg">
  <img alt="${esc(p.name)} — ${esc(p.description)}" src="${base}/card-${p.id}-light.svg">
</picture>`;
  return p.link ? `<a href="${esc(p.link)}">${pic}</a>` : pic;
}

function projectsSection() {
  const links = PROJECTS.filter((p) => p.links?.length)
    .map((p) => `<b>${esc(p.name)}</b> &nbsp;${p.links.map(([l, u]) => `<a href="${esc(u)}">${l}</a>`).join(" · ")}`)
    .join(" &nbsp;|&nbsp; ");
  return [`<p align="center">`, PROJECTS.map(projectCard).join("\n"), `</p>`, "", `<p align="center"><sub>${links}</sub></p>`].join("\n");
}

// ---------------------------------------------------------------- main

function replaceSection(readme, name, content) {
  const re = new RegExp(`(<!-- ${name}:START -->)[\\s\\S]*?(<!-- ${name}:END -->)`);
  if (!re.test(readme)) throw new Error(`README.md is missing the <!-- ${name}:START --> / <!-- ${name}:END --> markers.`);
  return readme.replace(re, (_, a, b) => `${a}\n${content}\n${b}`);
}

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
    if (p.photo !== "incoming") await copyFile(join(OUT, "projects", p.photo), join(assets, "projects", p.photo));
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
  const readmePath = join(ROOT, "README.md");
  let readme = await readFile(readmePath, "utf8");

  // 1. Everything that needs no GitHub data — always regenerated, even if the API call below fails.
  const fixed = { "projects/incoming.svg": renderIncoming(), "projects/blank.svg": BLANK };
  for (const [mode, t] of Object.entries(THEMES)) {
    fixed[`hello-${mode}.svg`] = renderHello(t);
    for (const [name, svg] of Object.entries(renderProjects(t, ROOT))) fixed[`projects/${name}-${mode}.svg`] = svg;
  }
  await writeAll(OUT, fixed);
  await writeSiteProfile();
  readme = replaceSection(readme, "PROJECTS", projectsSection());
  readme = replaceSection(readme, "EXPERIENCE", experienceSection());
  await writeFile(readmePath, readme);
  console.log(`Wrote ${Object.keys(fixed).length} static SVGs and site/public/data/profile.*.json.`);
  if (STATIC_ONLY) return;

  // 2. Stats from the GitHub API.
  let raw;
  if (MOCK) raw = JSON.parse(await readFile(MOCK, "utf8"));
  else {
    if (!TOKEN) throw new Error("Set GH_TOKEN (or run with --mock=file.json or --static).");
    raw = await fetchAll();
  }
  const s = summarize(raw);
  const colorMap = buildColorMap(s);
  const files = {};
  for (const [mode, t] of Object.entries(THEMES)) {
    files[`overview-${mode}.svg`] = overviewCard(t, s);
    files[`languages-all-${mode}.svg`] = langCard(t, "languages", "Overall", "by code size, all repositories", s.overallLangs, colorMap);
  }
  await writeAll(OUT, files);
  await writeAll(SITE, { "data/stats.json": JSON.stringify(siteStats(s, colorMap)) });
  await writeFile(readmePath, replaceSection(readme, "STATS", statsSection(s)));
  console.log(`Wrote ${Object.keys(files).length} stats SVGs and site/public/data/stats.json (${s.years.map((y) => y.year).join(", ")}).`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
