#!/usr/bin/env node
// Writes README.md, the GitHub profile, and its pictures (assets/readme/) from profile-data.mjs.
// Run it after changing the name, the hero, the "about" texts or the links, and commit the result:
//
//   node scripts/readme.mjs       (needs `npm install` in site/: it takes the font and the icons from there)

import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ABOUT, CV_FILES, HERO, LINKS, NAME, SITE_URL } from "./profile-data.mjs";
import { BUTTONS, THEMES, esc, renderCover } from "./readme-art.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PICTURES = "assets/readme";

const LABEL = `${NAME}. ${HERO.role.replaceAll(" | ", ", ")}. ${HERO.title.join(" ")}`;
const TARGETS = {
  portfolio: SITE_URL,
  cv: `${LINKS.github}/EmersonHoruss/raw/main/${CV_FILES.en}`,
  linkedin: LINKS.linkedin,
  youtube: LINKS.youtube,
  email: `mailto:${LINKS.email}`,
};

// No spaces or line breaks between tags: GitHub would show them as underlined gaps between the buttons.
const source = (media, file) => `<source media="${media}" srcset="./${PICTURES}/${file}.svg">`;
const image = (file, alt, extra = "") => `<img alt="${esc(alt)}" src="./${PICTURES}/${file}.svg"${extra}>`;
const link = (href, content) => `<a\n  href="${esc(href)}">${content}</a>`;

const DARK = "(prefers-color-scheme: dark)";
const PHONE = "(max-width: 767px)";

const cover = link(SITE_URL, `<picture>${[
  source(`${PHONE} and ${DARK}`, "cover-phone-dark"),
  source(PHONE, "cover-phone-light"),
  source(DARK, "cover-wide-dark"),
  image("cover-wide-light", LABEL, ' width="100%"'),
].join("")}</picture>`);

// The portfolio and the CV go on the first row; the social icons go on their own row below.
const BUTTON_ROWS = [["portfolio", "cv"], ["linkedin", "youtube", "email"]];
const button = (id) =>
  link(TARGETS[id], `<picture>${source(DARK, `${id}-dark`)}${image(`${id}-light`, BUTTONS[id].label)}</picture>`);
const buttons = BUTTON_ROWS.map((row) => row.map(button).join("")).join("<br>");

// Each sentence of a paragraph starts its own line.
const paragraph = (text) => `<p align="center">${esc(text).replaceAll(". ", ".<br>")}</p>`;

const readme = `<!-- Written by scripts/readme.mjs. Edit scripts/profile-data.mjs instead. -->

<p align="center">${cover}</p>

<p align="center">${buttons}</p>

<h3 align="center">${esc(ABOUT.statement)}</h3>

${ABOUT.paragraphs.map(paragraph).join("\n\n")}
`;

const pictures = Object.entries(THEMES).flatMap(([mode, theme]) => [
  ...["wide", "phone"].map((shape) => [`cover-${shape}-${mode}`, renderCover(theme, shape, { name: NAME, hero: HERO, label: LABEL })]),
  ...Object.entries(BUTTONS).map(([id, { render }]) => [`${id}-${mode}`, render(theme, mode)]),
]);

await mkdir(join(ROOT, PICTURES), { recursive: true });
await Promise.all(pictures.map(([name, svg]) => writeFile(join(ROOT, PICTURES, `${name}.svg`), svg)));
await writeFile(join(ROOT, "README.md"), readme);
console.log(`Wrote README.md and ${pictures.length} pictures in ${PICTURES}/.`);
