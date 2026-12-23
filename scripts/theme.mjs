// Shared palette. "Tech" look: GitHub-native surfaces + a cyan / violet accent pair.
// Language series colors are a CVD-validated categorical order (stepped separately per mode).

export const FONT = `-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif`;
export const MONO = `'JetBrains Mono', 'Cascadia Code', 'SF Mono', Consolas, 'Liberation Mono', Menlo, monospace`;

export const THEMES = {
  dark: {
    surface: "#161b22",
    tile: "#0d1117",
    border: "#30363d",
    text: "#e6edf3",
    muted: "#8b949e",
    accent: "#22d3ee",
    accentSoft: "#1b6f86",
    accent2: "#a78bfa",
    other: "#6e7681",
    grid: "#21262d",
    good: "#3fb950",
    warn: "#d29922",
    series: ["#338ced", "#e76624", "#00a888", "#d28e05", "#e24d8b", "#0aac23", "#9887ef", "#eb6263"],
  },
  light: {
    surface: "#f6f8fa",
    tile: "#ffffff",
    border: "#d0d7de",
    text: "#1f2328",
    muted: "#59636e",
    accent: "#0e7490",
    accentSoft: "#8fd3e3",
    accent2: "#6d28d9",
    other: "#8c959f",
    grid: "#eaeef2",
    good: "#1a7f37",
    warn: "#9a6700",
    series: ["#257de0", "#f47230", "#00b894", "#f2a600", "#ee7fac", "#008a17", "#6a4ce2", "#ec4647"],
  },
};

export const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Greedy word wrap using an average glyph width (no font metrics available server-side).
export function wrap(text, maxWidth, fontSize, factor = 0.54) {
  const maxChars = Math.floor(maxWidth / (fontSize * factor));
  const lines = [];
  let line = "";
  for (const word of String(text).split(/\s+/)) {
    if (line && (line + " " + word).length > maxChars) {
      lines.push(line);
      line = word;
    } else line = line ? line + " " + word : word;
  }
  if (line) lines.push(line);
  return lines;
}

export const textWidth = (s, fontSize, factor = 0.56) => String(s).length * fontSize * factor;

export const fmt =(n) => Number(n).toLocaleString("en-US");
