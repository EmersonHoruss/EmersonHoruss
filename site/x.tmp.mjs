import { chromium } from "@playwright/test";
const b = await chromium.launch();
await Promise.all([[800, 700], [800, 1100], [600, 700]].map(async ([w, h]) => {
  const p = await b.newPage({ viewport: { width: w, height: h } }); await p.goto("http://localhost:5173/EmersonHoruss/"); await p.getByTestId("period-view").waitFor({ state: "attached" }); await p.waitForTimeout(800);
  const out = [];
  for (const id of ["education", "about", "stats", "education", "projects", "experience"]) {
    await p.locator(`[data-testid=bottom-nav] a[href="#${id}"]`).click();
    await p.waitForTimeout(2200);
    out.push(id + "->" + await p.evaluate((id) => document.querySelector("[data-testid=bottom-nav] [aria-current]")?.getAttribute("href") + "@" + Math.round(document.getElementById(id).getBoundingClientRect().top), id));
  }
  console.log(w, h, out.join("  "));
}));
await b.close();
