// Picture of the projects that have no screenshot yet.

const FONT = `-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif`;
const MONO = `'JetBrains Mono', 'Cascadia Code', 'SF Mono', Consolas, 'Liberation Mono', Menlo, monospace`;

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
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Incoming — work in progress">
<title>Incoming — work in progress</title>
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
