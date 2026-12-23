// Assets that don't depend on GitHub data: the animated greeting and the project banners.
// Edit PROJECTS / PHRASES here and re-run the generator.

import { FONT, MONO, esc } from "./theme.mjs";

const PHRASES = ["Full Stack Developer", "Software Engineer", "AI-powered Development", "Building software end to end"];

export const PROJECTS = {
  codead: {
    status: "FLAGSHIP",
    name: "CODEAD",
    tagline: ["Entity modeling language that generates", "Spring Boot backends: CRUD + advanced queries"],
    chips: ["Java 17", "Spring Boot 3", "ANTLR4", "FreeMarker", "React"],
  },
  adysa: {
    status: "CLIENT PROJECT · PRIVATE",
    name: "ADYSA",
    tagline: ["Real-time sales & inventory for a two-branch", "business. Offline-first web + Android app"],
    chips: ["NestJS", "React 19", "Prisma", "MySQL", "Socket.IO", "Capacitor"],
  },
  corex: {
    status: "IN PROGRESS",
    name: "COREX ERP",
    tagline: ["ERP for a clothing retail business:", "inventory, sales, products and stores"],
    chips: ["NestJS", "Next.js", "PostgreSQL"],
  },
  agent: {
    status: "COMING SOON",
    name: "AI AGENT",
    tagline: ["An AI agent that automates real work.", "Details coming soon"],
    chips: ["AI", "LLMs", "Automation"],
  },
};

// ---------------------------------------------------------------- greeting

export function renderHello(t) {
  const W = 600, H = 150;
  const x0 = 76, y = 104, size = 20, cw = 12; // mono glyph advance forced via textLength
  const n = PHRASES.length;
  const per = 4; // seconds per phrase
  const dur = n * per;

  // Discrete typewriter timeline: [time (s), phraseIndex, visibleChars]
  const frames = [];
  PHRASES.forEach((p, i) => {
    const s = i * per;
    const typeEnd = s + 0.09 * p.length;
    for (let c = 0; c <= p.length; c++) frames.push([s + (typeEnd - s) * (c / p.length), i, c]);
    const holdEnd = s + per - 0.9;
    for (let c = p.length; c >= 0; c--) frames.push([holdEnd + 0.6 * (1 - c / p.length), i, c]);
  });
  const kt = (sec) => (sec / dur).toFixed(4);

  const texts = PHRASES.map((p, i) => {
    const own = frames.map(([s, idx, c]) => [s, idx === i ? c : 0]);
    const times = own.map(([s]) => s);
    const vals = own.map(([, c]) => c * cw);
    return `<clipPath id="c${i}"><rect x="${x0}" y="${y - 22}" height="30" width="0">
    <animate attributeName="width" dur="${dur}s" repeatCount="indefinite" calcMode="discrete"
      keyTimes="${times.map(kt).join(";")}" values="${vals.join(";")}"/></rect></clipPath>
  <text x="${x0}" y="${y}" class="type" clip-path="url(#c${i})" textLength="${p.length * cw}" lengthAdjust="spacingAndGlyphs">${esc(p)}</text>`;
  }).join("\n  ");

  const caretTimes = frames.map(([s]) => s);
  const caretVals = frames.map(([, , c]) => x0 + c * cw + 2);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Hi, I'm Emerson Perales — ${esc(PHRASES.join(" · "))}">
<title>Hi, I'm Emerson Perales</title>
<defs>
  <linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="${t.accent}"/><stop offset="1" stop-color="${t.accent2}"/></linearGradient>
</defs>
<style>
  .hi { font-family: ${FONT}; font-size: 34px; font-weight: 800; fill: ${t.text}; }
  .name { fill: url(#g); }
  .type { font-family: ${MONO}; font-size: ${size}px; fill: ${t.text}; }
  .prompt { font-family: ${MONO}; font-size: ${size}px; font-weight: 700; fill: ${t.accent}; }
  .wave { font-size: 34px; transform-box: fill-box; transform-origin: 70% 80%; animation: wave 2.4s ease-in-out infinite; }
  .caret { animation: blink 1s steps(1) infinite; }
  @keyframes wave { 0%,60%,100% { transform: rotate(0); } 10%,30% { transform: rotate(14deg); } 20% { transform: rotate(-8deg); } 40% { transform: rotate(-4deg); } 50% { transform: rotate(10deg); } }
  @keyframes blink { 50% { opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .wave, .caret { animation: none; } }
</style>
<text x="22" y="58" class="wave">👋</text>
<text x="${x0}" y="58" class="hi">Hi, I'm <tspan class="name">Emerson Perales</tspan></text>
<text x="22" y="${y}" class="prompt">&gt;_</text>
  ${texts}
<rect class="caret" x="${x0}" y="${y - 18}" width="10" height="22" rx="1" fill="${t.accent}">
  <animate attributeName="x" dur="${dur}s" repeatCount="indefinite" calcMode="discrete"
    keyTimes="${caretTimes.map(kt).join(";")}" values="${caretVals.join(";")}"/>
</rect>
<text x="22" y="136" style="font-family:${FONT};font-size:17px;fill:${t.muted}">📍 Peru · 4+ years building web software</text>
</svg>`;
}

// ---------------------------------------------------------------- project banners

function chipWidth(s) {
  return Math.round(s.length * 7.4 + 22);
}

function banner(t, p) {
  const W = 600, H = 300;
  let x = 28;
  const chips = p.chips
    .map((c) => {
      const w = chipWidth(c);
      const out = `<rect x="${x}" y="232" width="${w}" height="30" rx="15" fill="${t.tile}" stroke="${t.border}"/>
  <text x="${x + w / 2}" y="252" class="chip" text-anchor="middle">${esc(c)}</text>`;
      x += w + 8;
      return out;
    })
    .join("\n  ");
  const statusW = Math.round(p.status.length * 7.2 + 24);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(p.name)} — ${esc(p.tagline.join(" "))}">
<title>${esc(p.name)}</title>
<defs>
  <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="${t.border}"/></pattern>
  <radialGradient id="glow" cx="0.85" cy="0.1" r="0.7"><stop offset="0" stop-color="${t.accent}" stop-opacity=".28"/><stop offset="1" stop-color="${t.accent}" stop-opacity="0"/></radialGradient>
  <linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="${t.accent}"/><stop offset="1" stop-color="${t.accent2}"/></linearGradient>
  <clipPath id="r"><rect width="${W}" height="${H}" rx="14"/></clipPath>
</defs>
<style>
  text { font-family: ${FONT}; }
  .st { font-size: 12px; font-weight: 700; letter-spacing: .08em; fill: ${t.accent}; }
  .nm { font-size: 46px; font-weight: 800; fill: url(#g); letter-spacing: -.01em; }
  .tg { font-size: 17px; fill: ${t.muted}; }
  .chip { font-size: 13px; font-weight: 600; fill: ${t.text}; }
</style>
<g clip-path="url(#r)">
  <rect width="${W}" height="${H}" fill="${t.surface}"/>
  <rect width="${W}" height="${H}" fill="url(#dots)" opacity=".7"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
</g>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="14" fill="none" stroke="${t.border}"/>
<rect x="28" y="28" width="${statusW}" height="26" rx="13" fill="none" stroke="${t.accent}" stroke-opacity=".6"/>
<text x="${28 + statusW / 2}" y="45.5" class="st" text-anchor="middle">${esc(p.status)}</text>
<text x="28" y="126" class="nm">${esc(p.name)}</text>
<text x="28" y="166" class="tg">${esc(p.tagline[0])}</text>
<text x="28" y="192" class="tg">${esc(p.tagline[1] ?? "")}</text>
  ${chips}
</svg>`;
}

export function renderBanners(t) {
  return Object.fromEntries(Object.entries(PROJECTS).map(([k, p]) => [k, banner(t, p)]));
}
