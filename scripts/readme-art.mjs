// Pictures of the README, in the style of the portfolio. GitHub drops any style from a README, so the colors, the font
// and even the room between the buttons have to be inside the pictures.

import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const fromSite = createRequire(new URL("../site/package.json", import.meta.url));
const { createElement } = fromSite("react");
const { renderToStaticMarkup } = fromSite("react-dom/server");
const { FaLinkedin } = fromSite("react-icons/fa6");
const { SiGmail, SiYoutube } = fromSite("react-icons/si");
const { TbDownload, TbWorld } = fromSite("react-icons/tb");

export const THEMES = {
  light: { cover: "#f5f4ff", surface: "#ffffff", ink: "#14183a", muted: "#474d75", line: "#cfd6ea", accent: "#4f3fe0", onAccent: "#ffffff" },
  dark: { cover: "#14183a", surface: "#14183a", ink: "#ffffff", muted: "#b4bbe3", line: "#343a6e", accent: "#a79dff", onAccent: "#14183a" },
};

const LAYERS = { ai: "#c6f135", interface: "#ff5c7a", api: "#6a5cff", data: "#00a896", cloud: "#ffb020" };
const DARK_INK = "#14183a";

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const fontFile = fromSite.resolve("@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2");
const FONT_STYLE = `@font-face{font-family:Bricolage;src:url(data:font/woff2;base64,${readFileSync(fontFile).toString("base64")});font-weight:200 800}
text{font-family:Bricolage,'Segoe UI',sans-serif}`;
const FLOW_STYLE = `.flow{fill:none;stroke:${DARK_INK};stroke-width:2.5;stroke-dasharray:6 7;animation:flow .9s linear infinite}
@keyframes flow{to{stroke-dashoffset:-13}}
@media(prefers-reduced-motion:reduce){.flow{animation:none}}`;

function svg({ width, height, label, style = "" }, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(label)}">
${style && `<style>${style}</style>\n`}${body}
</svg>
`;
}

const text = (value, { x, y, size, weight, fill, extra = "" }) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${extra}>${esc(value)}</text>`;

const icon = (Icon, { x, y, size, color }) =>
  `<g transform="translate(${x} ${y})">${renderToStaticMarkup(createElement(Icon, { size, color }))}</g>`;

// ---------------------------------------------------------------- drawing

// The same drawing as the hero of the site (site/src/widgets/hero/ui/LayerStack.tsx), without its interaction.
const PLATES = [{ id: "interface", y: 196 }, { id: "api", y: 290 }, { id: "data", y: 384 }];
const PIPES = [{ id: "ai", x: 112 }, { id: "cloud", x: 248 }];
const PLATE_ART = {
  interface: `<rect x="-38" y="-38" width="76" height="14" rx="4"/><rect x="-38" y="-18" width="46" height="56" rx="4"/>
<rect x="14" y="-18" width="24" height="25" rx="4"/><rect x="14" y="13" width="24" height="25" rx="4"/>`,
  api: `<text y="17" text-anchor="middle" font-size="54" font-weight="700">{ }</text>`,
  data: `<rect x="-38" y="-38" width="76" height="15" rx="3"/>${[-18, 1, 20]
    .flatMap((y) => [-38, -11, 16].map((x) => `<rect x="${x}" y="${y}" width="22" height="14" rx="3" opacity=".8"/>`)).join("")}`,
};
const NODES = [[-30, -30], [30, -30], [-30, 30], [30, 30], [-36, 0], [36, 0]];

function plate(theme, { id, y }, from, name) {
  const outline = `<path d="M180 ${y - 54}L340 ${y}L180 ${y + 54}L20 ${y}Z"`;
  const paint = (color) => `fill="${color}" stroke="${color}" stroke-width="14" stroke-linejoin="round"`;
  const pipes = PIPES.map((pipe) => {
    const flow = pipe.id === "ai" ? `M${pipe.x} ${from}V${y + 4}` : `M${pipe.x} ${y + 4}V${from}`;
    return `<path d="M${pipe.x - 22} ${from}V${y}A22 9 0 0 0 ${pipe.x + 22} ${y}V${from}Z" fill="${LAYERS[pipe.id]}"/><path d="${flow}" class="flow"/>`;
  });
  return [
    `${outline} ${paint(LAYERS[id])} transform="translate(0 13)"/>`,
    `${outline} ${paint("#000000")} opacity=".3" transform="translate(0 13)"/>`,
    `${outline} ${paint(LAYERS[id])}/>`,
    `<g transform="matrix(1.6 .54 -1.6 .54 180 ${y})" fill="#ffffff">${PLATE_ART[id]}</g>`,
    `<path d="M354 ${y}H374" stroke="${theme.ink}" stroke-width="2.5"/>`,
    text(name, { x: 384, y: y + 7, size: 24, weight: 700, fill: theme.ink }),
    ...pipes,
  ].join("\n");
}

function layerStack(theme, layers) {
  const name = (id) => layers.find((l) => l.id === id).name;
  const bend = (id, d) => `<path d="${d}" fill="none" stroke="${LAYERS[id]}" stroke-width="44"/><path d="${d}" class="flow"/>`;
  const label = { y: 92, size: 24, weight: 700, fill: theme.ink };
  return [
    `<path d="M90 392H180V496C124 496 90 476 90 392Z" fill="${LAYERS.ai}"/>`,
    bend("ai", "M180 40C146 40 112 34 112 100"),
    `<path d="M270 392H180V496C236 496 270 476 270 392Z" fill="${LAYERS.cloud}"/>`,
    bend("cloud", "M248 100C248 34 214 40 180 40"),
    ...PLATES.map((p, i) => plate(theme, p, i ? PLATES[i - 1].y + 13 : 98, name(p.id))).reverse(),
    `<circle cx="112" cy="84" r="34" fill="${LAYERS.ai}"/>`,
    `<g transform="translate(112 84) scale(.55)" fill="${DARK_INK}" stroke="${DARK_INK}" stroke-width="3">${NODES
      .map(([x, y]) => `<path d="M0 0L${x} ${y}"/><circle cx="${x}" cy="${y}" r="7"/>`).join("")}<circle r="12"/></g>`,
    text(name("ai"), { ...label, x: 68, extra: 'text-anchor="end"' }),
    `<circle cx="248" cy="84" r="34" fill="${LAYERS.cloud}"/>`,
    `<path d="M-24 22C-44 22-44-6-26-8C-24-30 8-34 14-14C38-18 44 22 22 22Z" fill="#ffffff" transform="translate(248 86) scale(.58)"/>`,
    text(name("cloud"), { ...label, x: 292 }),
  ].join("\n");
}

// ---------------------------------------------------------------- cover

const COVERS = {
  wide: {
    width: 1200, height: 440, radius: 24, left: 64,
    name: { y: 112, size: 42 }, role: { y: 152, size: 20, step: 0 }, title: { y: 264, size: 84, step: 86 },
    stack: "translate(752 14) scale(.8)", roleLines: (roles) => [roles.join("  ·  ")],
  },
  phone: {
    width: 640, height: 850, radius: 28, left: 44,
    name: { y: 92, size: 46 }, role: { y: 138, size: 27, step: 36 }, title: { y: 268, size: 72, step: 74 },
    stack: "translate(108 386) scale(.85)", roleLines: ([a, b, ...rest]) => [`${a}  ·  ${b}`, rest.join("  ·  ")],
  },
};

/** `shape`: "wide" or "phone". */
export function renderCover(theme, shape, { name, hero, label }) {
  const c = COVERS[shape];
  return svg({ width: c.width, height: c.height, label, style: `${FONT_STYLE}\n${FLOW_STYLE}` }, [
    `<rect x="1" y="1" width="${c.width - 2}" height="${c.height - 2}" rx="${c.radius}" fill="${theme.cover}" stroke="${theme.line}" stroke-width="2"/>`,
    text(name, { x: c.left, y: c.name.y, size: c.name.size, weight: 800, fill: theme.ink, extra: 'letter-spacing="-.02em"' }),
    ...c.roleLines(hero.role.split(" | ")).map((line, i) =>
      text(line, { x: c.left, y: c.role.y + i * c.role.step, size: c.role.size, weight: 600, fill: theme.muted })),
    ...hero.title.map((line, i) =>
      text(line, { x: c.left - 4, y: c.title.y + i * c.title.step, size: c.title.size, weight: 800, fill: theme.ink, extra: 'letter-spacing="-.036em"' })),
    `<g transform="${c.stack}">${layerStack(theme, hero.layers)}</g>`,
  ].join("\n"));
}

// ---------------------------------------------------------------- buttons

const SIZE = 44;
// Transparent room around each button. With it, the two wide ones still fit in one row on a 360 px phone.
const ROOM = { x: 4, y: 8 };

const button = (width, label, style, body) =>
  svg({ width: width + ROOM.x * 2, height: SIZE + ROOM.y * 2, label, style }, `<g transform="translate(${ROOM.x} ${ROOM.y})">${body}</g>`);

const pill = (label, Icon, width, primary) => (theme) => {
  const color = primary ? theme.onAccent : theme.ink;
  return button(width, label, FONT_STYLE, [
    `<rect x="1" y="1" width="${width - 2}" height="42" rx="21" fill="${primary ? theme.accent : theme.surface}" stroke="${primary ? theme.accent : theme.line}" stroke-width="1.5"/>`,
    icon(Icon, { x: 13, y: 13.5, size: 17, color }),
    text(label, { x: 36, y: 27, size: 14, weight: 700, fill: color }),
  ].join(""));
};

const round = (label, Icon, color) => (theme, mode) =>
  button(SIZE, label, "", [
    `<circle cx="22" cy="22" r="21" fill="${theme.surface}" stroke="${theme.line}" stroke-width="1.5"/>`,
    icon(Icon, { x: 12.5, y: 12.5, size: 19, color: color[mode] ?? color }),
  ].join(""));

export const BUTTONS = {
  portfolio: { label: "My portfolio", render: pill("My portfolio", TbWorld, 134, true) },
  cv: { label: "Download CV", render: pill("Download CV", TbDownload, 140, false) },
  linkedin: { label: "LinkedIn", render: round("LinkedIn", FaLinkedin, { light: "#0a66c2", dark: "#4a9eea" }) },
  youtube: { label: "YouTube", render: round("YouTube", SiYoutube, "#ff0000") },
  email: { label: "Email", render: round("Email", SiGmail, "#ea4335") },
};
