#!/usr/bin/env node
// Generates the profile README stats as themed SVG cards (dark + light).
//
//   GH_TOKEN=xxx node scripts/generate.mjs          -> real data from the GitHub GraphQL API
//   node scripts/generate.mjs --mock=data.json       -> saved/sample data, for previewing the design
//
// Output: assets/generated/*.svg and the section of README.md between
// <!-- STATS:START --> and <!-- STATS:END -->. Everything else in the README is hand-written.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { renderHello, renderBanners } from "./static-assets.mjs";
import { THEMES, FONT, esc, fmt } from "./theme.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "assets", "generated");
const USER = process.env.GH_USER || "EmersonHoruss";
const TOKEN = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
const MOCK = process.argv.find((a) => a.startsWith("--mock="))?.slice(7);

// Languages that are build noise rather than something you "use".
const EXCLUDED_LANGS = new Set(["Batchfile", "Procfile", "Dockerfile", "Makefile"]);
const MAX_LANGS = 8; // categorical slots; the rest folds into "Other"
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// ---------------------------------------------------------------- data

async function gql(query, variables) {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `bearer ${TOKEN}`, "Content-Type": "application/json", "User-Agent": "profile-stats" },
    body: JSON.stringify({ query, variables }),
  });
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

async function fetchYear(year, now) {
  const from = `${year}-01-01T00:00:00Z`;
  const to = year === now.getUTCFullYear() ? now.toISOString() : `${year}-12-31T23:59:59Z`;
  const d = await gql(
    `query($login: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $login) {
        contributionsCollection(from: $from, to: $to) {
          totalCommitContributions totalPullRequestContributions totalIssueContributions
          totalPullRequestReviewContributions totalRepositoryContributions restrictedContributionsCount
          contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } }
          commitContributionsByRepository(maxRepositories: 100) {
            contributions { totalCount }
            repository { nameWithOwner ${LANG_FIELDS} }
          }
        }
      }
    }`,
    { login: USER, from, to },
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
  const perYear = {};
  for (const y of years) perYear[y] = await fetchYear(y, now);
  return { now: now.toISOString(), createdAt: base.user.createdAt, years, repos, perYear };
}

// ---------------------------------------------------------------- shaping

function langShares(languages) {
  const edges = languages.edges.filter((e) => !EXCLUDED_LANGS.has(e.node.name));
  const total = edges.reduce((s, e) => s + e.size, 0);
  return total ? edges.map((e) => [e.node.name, e.size / total]) : [];
}

function summarize(raw) {
  const now = new Date(raw.now);
  const years = raw.years.map((year) => {
    const c = raw.perYear[year];
    const months = Array(12).fill(0);
    for (const w of c.contributionCalendar.weeks)
      for (const d of w.contributionDays)
        if (d.date.startsWith(String(year))) months[Number(d.date.slice(5, 7)) - 1] += d.contributionCount;

    // Languages for the year: each repo's language mix weighted by your commits to it that year.
    const langs = {};
    for (const r of c.commitContributionsByRepository)
      for (const [name, share] of langShares(r.repository.languages))
        langs[name] = (langs[name] || 0) + share * r.contributions.totalCount;

    const stars = raw.repos.reduce(
      (s, r) => s + r.stargazers.edges.filter((e) => e.starredAt.startsWith(String(year))).length,
      0,
    );
    return {
      year,
      contributions: c.contributionCalendar.totalContributions,
      commits: c.totalCommitContributions,
      prs: c.totalPullRequestContributions,
      issues: c.totalIssueContributions,
      reviews: c.totalPullRequestReviewContributions,
      reposCreated: c.totalRepositoryContributions,
      stars,
      months,
      lastMonth: year === now.getUTCFullYear() ? now.getUTCMonth() : 11,
      langs,
    };
  });

  // Overall languages: code size across all your own (non-fork) repos, private included.
  const overallLangs = {};
  for (const r of raw.repos)
    for (const e of r.languages.edges)
      if (!EXCLUDED_LANGS.has(e.node.name)) overallLangs[e.node.name] = (overallLangs[e.node.name] || 0) + e.size;

  const total = (k) => years.reduce((s, y) => s + y[k], 0);
  return {
    now,
    since: new Date(raw.createdAt).getUTCFullYear(),
    years,
    overall: {
      contributions: total("contributions"),
      commits: total("commits"),
      prs: total("prs"),
      issues: total("issues"),
      stars: raw.repos.reduce((s, r) => s + r.stargazerCount, 0),
      repos: raw.repos.length,
      privateRepos: raw.repos.filter((r) => r.isPrivate).length,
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

const W = 600;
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

function yearCard(t, y, now) {
  const isCurrent = y.year === now.getUTCFullYear();
  const range = isCurrent ? `Jan 1 – ${MONTHS[now.getUTCMonth()]} ${now.getUTCDate()}, ${y.year}` : `Jan 1 – Dec 31, ${y.year}`;
  const body = [
    header(t, "activity", String(y.year), `<tspan class="num" style="font-size:15px">${fmt(y.contributions)}</tspan> contributions · ${range}`),
    tiles(t, [["Commits", y.commits], ["Pull requests", y.prs], ["Issues", y.issues], ["Stars earned", y.stars]], 60, 4),
    `<text x="${PAD}" y="168" class="lbl">Contributions per month</text>`,
    columnChart(
      t,
      y.months.map((v, i) => (i > y.lastMonth ? null : v)),
      MONTHS.map((m) => m[0] + m.slice(1)),
      { top: 178, height: 96, highlight: (i) => isCurrent && i === y.lastMonth },
    ),
  ].join("\n");
  return frame(t, 304, body, `${y.year}: ${y.contributions} contributions, ${y.commits} commits, ${y.prs} pull requests, ${y.issues} issues, ${y.stars} stars earned`);
}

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

function langCard(t, title, accentWord, note, langs, colorMap) {
  const total = Object.values(langs).reduce((a, b) => a + b, 0);
  const items = Object.entries(langs).map(([name, v]) => ({ name, pct: total ? (v / total) * 100 : 0 }))
    .sort((a, b) => b.pct - a.pct);
  const shown = items.filter((l) => l.name in colorMap && l.pct >= 0.5).slice(0, MAX_LANGS);
  const otherPct = 100 - shown.reduce((s, l) => s + l.pct, 0);
  if (otherPct >= 0.05) shown.push({ name: "Other", pct: otherPct, other: true });
  const color = (l) => (l.other ? t.other : t.series[colorMap[l.name]]);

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
  <img alt="${esc(alt)}" src="${p}-light.svg" width="100%">
</picture>`;
}

function statsSection(s) {
  const current = s.now.getUTCFullYear();
  const parts = [
    picture("overview", "All-time GitHub stats"),
    "",
    picture("languages-all", "Most used languages overall"),
    "",
    "### 📅 Year by year",
    "",
    "<sub>Tap a year to expand it.</sub>",
    "",
  ];
  for (const y of s.years) {
    parts.push(
      `<details${y.year === current ? " open" : ""}>`,
      `<summary><b>${y.year}</b> · ${fmt(y.contributions)} contributions · ${fmt(y.commits)} commits · ${fmt(y.prs)} PRs</summary>`,
      "<br>",
      "",
      picture(`year-${y.year}`, `${y.year} activity`),
      "",
      picture(`languages-${y.year}`, `${y.year} languages`),
      "",
      "</details>",
      "",
    );
  }
  parts.push(`<sub>Auto-updated daily by a GitHub Action · last update ${s.now.toISOString().slice(0, 10)} · includes private contributions</sub>`);
  return parts.join("\n");
}

// ---------------------------------------------------------------- main

async function main() {
  let raw;
  if (MOCK) raw = JSON.parse(await readFile(MOCK, "utf8"));
  else {
    if (!TOKEN) throw new Error("Set GH_TOKEN (or run with --mock=file.json).");
    raw = await fetchAll();
  }
  const s = summarize(raw);
  const colorMap = buildColorMap(s);
  await mkdir(OUT, { recursive: true });

  const files = {};
  for (const [mode, t] of Object.entries(THEMES)) {
    files[`overview-${mode}.svg`] = overviewCard(t, s);
    files[`languages-all-${mode}.svg`] = langCard(t, "languages", "Overall", "by code size, all repositories", s.overallLangs, colorMap);
    for (const y of s.years) {
      files[`year-${y.year}-${mode}.svg`] = yearCard(t, y, s.now);
      files[`languages-${y.year}-${mode}.svg`] = langCard(t, "languages", String(y.year), "weighted by commits that year", y.langs, colorMap);
    }
    files[`hello-${mode}.svg`] = renderHello(t);
    for (const [name, svg] of Object.entries(renderBanners(t))) files[`project-${name}-${mode}.svg`] = svg;
  }
  for (const [name, svg] of Object.entries(files)) await writeFile(join(OUT, name), svg);

  const readmePath = join(ROOT, "README.md");
  const readme = await readFile(readmePath, "utf8");
  const re = /(<!-- STATS:START -->)[\s\S]*?(<!-- STATS:END -->)/;
  if (!re.test(readme)) throw new Error("README.md is missing the <!-- STATS:START --> / <!-- STATS:END --> markers.");
  await writeFile(readmePath, readme.replace(re, `$1\n${statsSection(s)}\n$2`));
  console.log(`Wrote ${Object.keys(files).length} SVGs for ${s.years.length} years (${s.years.map((y) => y.year).join(", ")}).`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
