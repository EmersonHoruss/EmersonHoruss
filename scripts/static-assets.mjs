// Assets that don't depend on GitHub data: greeting, project cards (+ mobile carousel),
// the work-in-progress art, the experience timeline and education. Content lives in profile-data.mjs.

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { FONT, MONO, esc, wrap, textWidth } from "./theme.mjs";
import { NAME, PHRASES, PROJECTS, EXPERIENCE, EDUCATION, CERTIFICATIONS } from "./profile-data.mjs";

const svgOpen = (w, h, label) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">\n<title>${esc(label)}</title>`;

const dataUri = (mime, buf) => `data:${mime};base64,${Buffer.from(buf).toString("base64")}`;

// Pills that wrap onto new lines. Returns { svg, bottom }.
function chipRows(t, items, x0, y0, maxW, { size = 12, h = 24, gap = 6, prefix = "" } = {}) {
  let x = x0, y = y0, out = "";
  for (const c of items) {
    const w = Math.round(textWidth(prefix + c, size, 0.6) + 20);
    if (x > x0 && x + w > x0 + maxW) { x = x0; y += h + gap; }
    out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${t.tile}" stroke="${t.border}"/>
<text x="${x + w / 2}" y="${y + h / 2 + size * 0.36}" text-anchor="middle" style="font-family:${FONT};font-size:${size}px;font-weight:600;fill:${t.text}">${esc(prefix + c)}</text>\n`;
    x += w + gap;
  }
  return { svg: out, bottom: y + h };
}

// ---------------------------------------------------------------- greeting

export function renderHello(t) {
  const W = 600, H = 150;
  const x0 = 76, y = 104, size = 20, cw = 12; // mono glyph advance forced via textLength
  const per = 4; // seconds per phrase
  const dur = PHRASES.length * per;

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
    return `<clipPath id="c${i}"><rect x="${x0}" y="${y - 22}" height="30" width="0">
    <animate attributeName="width" dur="${dur}s" repeatCount="indefinite" calcMode="discrete"
      keyTimes="${own.map(([s]) => kt(s)).join(";")}" values="${own.map(([, c]) => c * cw).join(";")}"/></rect></clipPath>
  <text x="${x0}" y="${y}" class="type" clip-path="url(#c${i})" textLength="${p.length * cw}" lengthAdjust="spacingAndGlyphs">${esc(p)}</text>`;
  }).join("\n  ");

  return `${svgOpen(W, H, `Hi, I'm ${NAME} — ${PHRASES.join(" · ")}`)}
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
<text x="${x0}" y="58" class="hi">Hi, I'm <tspan class="name">${esc(NAME)}</tspan></text>
<text x="22" y="${y}" class="prompt">&gt;_</text>
  ${texts}
<rect class="caret" x="${x0}" y="${y - 18}" width="10" height="22" rx="1" fill="${t.accent}">
  <animate attributeName="x" dur="${dur}s" repeatCount="indefinite" calcMode="discrete"
    keyTimes="${frames.map(([s]) => kt(s)).join(";")}" values="${frames.map(([, , c]) => x0 + c * cw + 2).join(";")}"/>
</rect>
<text x="22" y="136" style="font-family:${FONT};font-size:17px;fill:${t.muted}">📍 Peru · 4+ years building web software</text>
</svg>`;
}

// ---------------------------------------------------------------- "incoming" art (theme-independent)

export function renderIncoming() {
  const W = 800, H = 400;
  // [row, width, color] — an abstract code skeleton behind the label
  const bars = [
    [0, 160, "#22d3ee"], [0, 260, "#a78bfa"], [1, 120, "#8b949e"], [1, 200, "#22d3ee"],
    [2, 300, "#8b949e"], [3, 90, "#a78bfa"], [3, 180, "#8b949e"], [4, 240, "#22d3ee"], [5, 140, "#8b949e"],
  ];
  const indent = [0, 1, 2, 2, 1, 0];
  const lineX = {};
  let code = "";
  for (const [row, w, c] of bars) {
    const x = 196 + indent[row] * 28 + (lineX[row] || 0);
    code += `<rect x="${x}" y="${132 + row * 30}" width="${w}" height="12" rx="6" fill="${c}" opacity=".3"/>`;
    lineX[row] = (lineX[row] || 0) + w + 14;
  }
  return `${svgOpen(W, H, "Incoming — work in progress")}
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b1020"/><stop offset="1" stop-color="#1b1442"/></linearGradient>
  <linearGradient id="tx" x1="0" x2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset="1" stop-color="#a78bfa"/></linearGradient>
  <radialGradient id="glow" cx=".5" cy=".55" r=".5"><stop offset="0" stop-color="#22d3ee" stop-opacity=".2"/><stop offset="1" stop-color="#22d3ee" stop-opacity="0"/></radialGradient>
  <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#ffffff" stroke-opacity=".05"/></pattern>
</defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/>
<rect width="${W}" height="${H}" fill="url(#grid)"/>
<rect x="160" y="70" width="480" height="270" rx="14" fill="#0d1117" fill-opacity=".85" stroke="#30363d"/>
<path d="M160 104H640" stroke="#30363d"/>
<circle cx="184" cy="87" r="5" fill="#ff5f57"/><circle cx="202" cy="87" r="5" fill="#febc2e"/><circle cx="220" cy="87" r="5" fill="#28c840"/>
${code}
<rect width="${W}" height="${H}" fill="url(#glow)"/>
<text x="400" y="236" text-anchor="middle" style="font-family:${FONT};font-size:60px;font-weight:800;letter-spacing:.18em;fill:url(#tx)">INCOMING</text>
<text x="400" y="276" text-anchor="middle" style="font-family:${MONO};font-size:20px;fill:#8b949e">&lt;work in progress /&gt;</text>
</svg>`;
}

// ---------------------------------------------------------------- project cards

const CARD_W = 400;
const PHOTO_H = 200;
const PADX = 20;

function photoUri(root, photo) {
  if (photo === "incoming") return dataUri("image/svg+xml", renderIncoming());
  return dataUri("image/jpeg", readFileSync(join(root, "assets", "generated", "projects", photo)));
}

// Card body; ids are prefixed so several cards can share one document (the carousel).
function cardGroup(t, p, root, H, pre) {
  const incoming = p.status === "INCOMING";
  const sw = Math.round(textWidth(p.status, 11, 0.68) + 22);
  let y = PHOTO_H + 38;
  let body = `<text x="${PADX}" y="${y}" style="font-family:${FONT};font-size:23px;font-weight:800;fill:url(#${pre}g)">${esc(p.name)}</text>`;
  y += 22;
  body += `<text x="${PADX}" y="${y}" style="font-family:${FONT};font-size:13px;font-weight:600;letter-spacing:.03em;fill:${t.muted}">${esc(p.kind.toUpperCase())}</text>`;
  y += 28;
  for (const line of wrap(p.description, CARD_W - 2 * PADX, 15)) {
    body += `<text x="${PADX}" y="${y}" style="font-family:${FONT};font-size:15px;fill:${t.text}">${esc(line)}</text>`;
    y += 21;
  }
  if (p.progress) {
    y += 14;
    let x = PADX;
    for (const [label, state] of p.progress) {
      const done = state === "done";
      const txt = `${label} · ${state}`;
      const w = Math.round(textWidth(txt, 12, 0.58) + 34);
      const c = done ? t.good : t.warn;
      body += `<rect x="${x}" y="${y - 16}" width="${w}" height="24" rx="12" fill="none" stroke="${c}" stroke-opacity=".7"/>
<circle cx="${x + 13}" cy="${y - 4}" r="4" fill="${done ? c : "none"}" stroke="${c}" stroke-width="1.6"/>
<text x="${x + 24}" y="${y}" style="font-family:${FONT};font-size:12px;font-weight:600;fill:${c}">${esc(txt)}</text>`;
      x += w + 8;
    }
    y += 18;
  }
  const chips = chipRows(t, p.chips, PADX, y, CARD_W - 2 * PADX);
  body += chips.svg;

  return {
    bottom: chips.bottom + 22,
    svg: `<defs>
  <linearGradient id="${pre}g" x1="0" x2="1"><stop offset="0" stop-color="${t.accent}"/><stop offset="1" stop-color="${t.accent2}"/></linearGradient>
  <clipPath id="${pre}c"><rect width="${CARD_W}" height="${H}" rx="14"/></clipPath>
</defs>
<g clip-path="url(#${pre}c)">
  <rect width="${CARD_W}" height="${H}" fill="${t.surface}"/>
  <image href="${photoUri(root, p.photo)}" width="${CARD_W}" height="${PHOTO_H}" preserveAspectRatio="xMidYMid slice"/>
  <path d="M0 ${PHOTO_H + 0.5}H${CARD_W}" stroke="${t.border}"/>
</g>
<rect x=".5" y=".5" width="${CARD_W - 1}" height="${H - 1}" rx="14" fill="none" stroke="${t.border}"/>
<rect x="14" y="14" width="${sw}" height="24" rx="12" fill="#0d1117" fill-opacity=".82" stroke="${incoming ? "#e3b341" : "#22d3ee"}" stroke-opacity=".8"/>
<text x="${14 + sw / 2}" y="30" text-anchor="middle" style="font-family:${FONT};font-size:11px;font-weight:700;letter-spacing:.08em;fill:${incoming ? "#e3b341" : "#22d3ee"}">${esc(p.status)}</text>
${body}`,
  };
}

export function renderProjects(t, root) {
  // Every card gets the height of the tallest one, so the grid lines up.
  const H = Math.max(...PROJECTS.map((p) => cardGroup(t, p, root, 0, "m").bottom));
  const files = {};
  for (const p of PROJECTS)
    files[`card-${p.id}`] = `${svgOpen(CARD_W, H, `${p.name} — ${p.kind}. ${p.description}`)}\n${cardGroup(t, p, root, H, "").svg}\n</svg>`;

  // Mobile carousel: the same cards sliding horizontally, with a dot indicator.
  const n = PROJECTS.length;
  const hold = 3.6, move = 0.7, step = hold + move, dur = n * step;
  const CH = H + 30;
  const times = [], tx = [], splines = [];
  for (let k = 0; k < n; k++) {
    times.push(k * step, k * step + hold);
    tx.push(`${-k * CARD_W} 0`, `${-k * CARD_W} 0`);
    splines.push("0 0 1 1", ".45 0 .2 1");
  }
  times.push(dur);
  tx.push(`${-n * CARD_W} 0`); // slide onto a copy of the first card, then loop seamlessly
  const kt = times.map((s) => (s / dur).toFixed(4)).join(";");

  const slides = [...PROJECTS, PROJECTS[0]]
    .map((p, i) => `<g transform="translate(${i * CARD_W} 0)">${cardGroup(t, p, root, H, `s${i}`).svg}</g>`)
    .join("\n");

  const dotX = (i) => CARD_W / 2 - ((n - 1) * 16) / 2 + i * 16;
  const dots = PROJECTS.map((_, i) => `<circle cx="${dotX(i)}" cy="${H + 16}" r="4" fill="${t.border}"/>`).join("");
  const ix = [];
  for (let k = 0; k < n; k++) ix.push(dotX(k) - 9, dotX(k) - 9);
  ix.push(dotX(0) - 9);

  files["carousel"] = `${svgOpen(CARD_W, CH, `Featured projects: ${PROJECTS.map((p) => p.name).join(", ")}`)}
<defs><clipPath id="view"><rect width="${CARD_W}" height="${H}" rx="14"/></clipPath></defs>
<g clip-path="url(#view)"><g>
<animateTransform attributeName="transform" type="translate" dur="${dur}s" repeatCount="indefinite"
  calcMode="spline" keyTimes="${kt}" values="${tx.join(";")}" keySplines="${splines.join(";")}"/>
${slides}
</g></g>
${dots}
<rect y="${H + 12}" width="18" height="8" rx="4" fill="${t.accent}">
  <animate attributeName="x" dur="${dur}s" repeatCount="indefinite" calcMode="spline"
    keyTimes="${kt}" values="${ix.join(";")}" keySplines="${splines.join(";")}"/>
</rect>
</svg>`;
  return files;
}

// Transparent 1px placeholder: hides the other cards on mobile, where the carousel shows them all.
export const BLANK = `<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1" viewBox="0 0 1 1"/>`;

// ---------------------------------------------------------------- timeline (experience / education)

const TW = 460;
const RAIL = 26;
const TX = 56;
const TMAX = TW - TX - 24;

function timeline(t, entries, label, extra) {
  let y = 24, body = "";
  const dots = [];
  for (const e of entries) {
    dots.push({ y: y + 9, current: e.current });
    body += `<text x="${TX}" y="${y + 14}" style="font-family:${FONT};font-size:13px;font-weight:700;letter-spacing:.07em;fill:${e.current ? t.accent : t.muted}">${esc(e.dates.toUpperCase())}</text>`;
    y += 42;
    for (const line of wrap(e.title, TMAX, 20, 0.58)) {
      body += `<text x="${TX}" y="${y}" style="font-family:${FONT};font-size:20px;font-weight:700;fill:${t.text}">${esc(line)}</text>`;
      y += 26;
    }
    for (const line of wrap(e.subtitle, TMAX, 16, 0.56)) {
      body += `<text x="${TX}" y="${y - 2}" style="font-family:${FONT};font-size:16px;font-weight:600;fill:${t.accent2}">${esc(line)}</text>`;
      y += 22;
    }
    y += 6;
    for (const line of wrap(e.summary ?? "", TMAX, 16)) {
      body += `<text x="${TX}" y="${y}" style="font-family:${FONT};font-size:16px;fill:${t.muted}">${esc(line)}</text>`;
      y += 22;
    }
    for (const h of e.highlights ?? []) {
      wrap(h, TMAX - 18, 15).forEach((line, i) => {
        if (i === 0) body += `<path d="M${TX + 2} ${y - 10} l6 4 -6 4z" fill="${t.accent}"/>`;
        body += `<text x="${TX + 18}" y="${y}" style="font-family:${FONT};font-size:15px;fill:${t.text}">${esc(line)}</text>`;
        y += 21;
      });
    }
    if (e.tech?.length) {
      const c = chipRows(t, e.tech, TX, y + 2, TMAX, { size: 13, h: 26 });
      body += c.svg;
      y = c.bottom + 6;
    }
    y += 26;
  }
  if (extra) {
    const c = extra(y);
    body += c.svg;
    y = c.bottom + 26;
  }
  const H = y;
  let rail = `<path d="M${RAIL} ${dots[0].y}V${dots[dots.length - 1].y}" stroke="${t.border}" stroke-width="2"/>`;
  for (const d of dots) {
    if (d.current)
      rail += `<circle cx="${RAIL}" cy="${d.y}" r="7" fill="${t.accent}" opacity=".35"><animate attributeName="r" values="7;14;7" dur="2.4s" repeatCount="indefinite"/><animate attributeName="opacity" values=".35;0;.35" dur="2.4s" repeatCount="indefinite"/></circle>
<circle cx="${RAIL}" cy="${d.y}" r="7" fill="${t.accent}"/>`;
    else rail += `<circle cx="${RAIL}" cy="${d.y}" r="6" fill="${t.surface}" stroke="${t.accent2}" stroke-width="2.5"/>`;
  }
  return `${svgOpen(TW, H, label)}
<rect x=".5" y=".5" width="${TW - 1}" height="${H - 1}" rx="12" fill="${t.surface}" stroke="${t.border}"/>
${rail}
${body}
</svg>`;
}

export function renderExperience(t) {
  const entries = EXPERIENCE.map((e) => ({ ...e, title: e.role, subtitle: e.type ? `${e.company} · ${e.type}` : e.company }));
  const label = "Professional experience: " + EXPERIENCE.map((e) => `${e.role} at ${e.company} (${e.dates})`).join("; ");
  return timeline(t, entries, label);
}

export function renderEducation(t) {
  const entries = EDUCATION.map((e) => ({ ...e, subtitle: e.school, summary: e.note }));
  const label = "Education: " + EDUCATION.map((e) => `${e.title}, ${e.school} (${e.dates})`).join("; ") +
    ". Certifications and courses: " + CERTIFICATIONS.join(", ");
  return timeline(t, entries, label, (y) => {
    const head = `<text x="${TX}" y="${y + 4}" style="font-family:${FONT};font-size:13px;font-weight:700;letter-spacing:.07em;fill:${t.muted}">CERTIFICATIONS &amp; COURSES</text>`;
    const c = chipRows(t, CERTIFICATIONS, TX, y + 18, TMAX, { size: 13, h: 28, prefix: "✓ " });
    return { svg: head + c.svg, bottom: c.bottom };
  });
}
