import { expect, test } from "@playwright/test";
import { mockData } from "./support/mockData";

test.beforeEach(async ({ page }) => {
  await mockData(page);
  await page.goto("./");
});

test("renders every section", async ({ page }) => {
  await expect(page).toHaveTitle(/Emerson/);
  for (const id of ["about", "projects", "stats", "experience", "education"]) {
    await expect(page.locator(`section#${id}`)).toBeVisible();
  }
  await expect(page.getByTestId("job").first()).toBeVisible();
  await expect(page.getByTestId("school")).toHaveCount(2);
});

test("switches between night and day and remembers the choice", async ({ page }) => {
  const html = page.locator("html");
  const toggle = page.getByRole("button", { name: /Switch to (day|night) mode/ });

  const initial = await html.getAttribute("data-mantine-color-scheme");
  await toggle.click();
  const next = initial === "dark" ? "light" : "dark";
  await expect(html).toHaveAttribute("data-mantine-color-scheme", next);

  await page.reload();
  await expect(html).toHaveAttribute("data-mantine-color-scheme", next);
});

test("stats keep the all-time overview visible while switching years", async ({ page }) => {
  const overview = page.getByTestId("stats-overview");
  const view = page.getByTestId("period-view");
  const selector = page.getByTestId("period-selector");

  await expect(view).toHaveAttribute("data-period", "2026"); // latest year first
  await expect(selector.getByText("All time")).toHaveCount(0);

  for (const year of ["2025", "2022", "2026"]) {
    await selector.getByText(year, { exact: true }).click();
    await expect(view).toHaveAttribute("data-period", year);
    await expect(view.getByTestId("stat-tile")).toHaveCount(4);
    await expect(view.getByText(`Languages in ${year}`)).toBeVisible();
    await expect(overview).toContainText("2,633");
  }
});

test("overview counts private repositories and lists languages", async ({ page }) => {
  const overview = page.getByTestId("stats-overview");
  await expect(overview).toContainText("3 public · 1 private");
  expect(await overview.getByTestId("language-legend-item").count()).toBeGreaterThan(1);
});

test("shows the last public push live from GitHub", async ({ page }) => {
  await expect(page.getByTestId("last-push").getByRole("link", { name: "erp" })).toHaveAttribute("href", /EmersonHoruss\/erp/);
});

test("stats still work when GitHub is unavailable", async ({ page }) => {
  await page.unrouteAll({ behavior: "ignoreErrors" });
  await mockData(page, { githubDown: true });
  await page.reload();
  await expect(page.getByTestId("period-view")).toBeVisible();
  await expect(page.getByTestId("stats-overview")).toBeVisible();
  await expect(page.getByTestId("last-push")).toHaveCount(0);
});

test("project cards are uniform with descriptions clamped to two lines", async ({ page }) => {
  const cards = page.locator("#projects article");
  await expect(cards).toHaveCount(4);

  const heights = await cards.evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().height)));
  expect(new Set(heights).size, `card heights: ${heights}`).toBe(1);

  const descriptions = page.getByTestId("project-description");
  for (const d of await descriptions.all()) {
    const { lines, clamp } = await d.evaluate((el) => {
      const s = getComputedStyle(el);
      return { lines: el.clientHeight / parseFloat(s.lineHeight), clamp: s.webkitLineClamp };
    });
    expect(clamp).toBe("2");
    expect(lines).toBeLessThanOrEqual(2.05);
  }
});

test("hovering a truncated description reveals the full text", async ({ page }) => {
  const long = "A deliberately long description. ".repeat(12).trim();
  await page.unrouteAll({ behavior: "ignoreErrors" });
  await mockData(page, { longDescription: long });
  await page.reload();

  const description = page.getByTestId("project-description").first();
  await expect(description).toHaveText(long);
  expect(await description.evaluate((el) => el.scrollHeight > el.clientHeight + 1), "text is clamped").toBe(true);

  await description.hover();
  const tooltip = page.getByRole("tooltip");
  await expect(tooltip).toBeVisible();
  await expect(tooltip).toHaveText(long);
});

test("download CV links to the full stack PDF", async ({ page }) => {
  const cv = page.getByRole("link", { name: /Download CV/i }).first();
  await expect(cv).toHaveAttribute("href", /\.pdf$/);
  await expect(cv).toHaveAttribute("download", /.*/);
});

test("technologies are shown as named icons, never as plain text", async ({ page }) => {
  await expect(page.getByRole("list", { name: "Frontend" }).getByRole("img", { name: "React", exact: true })).toBeVisible();
  await expect(page.locator("#about, #projects, #experience").locator("li[data-text]")).toHaveCount(0);
});

test("contact links are icons that reveal their value on hover", async ({ page }) => {
  const social = page.locator("#top").getByRole("navigation", { name: "Social links" });
  await expect(social).toHaveText("");
  const values = [
    "GitHub: github.com/EmersonHoruss",
    "LinkedIn: linkedin.com/in/david-emerson-perales-villanueva-7267231b5",
    "YouTube: youtube.com/@emerson-Labs",
    "Gmail: peralesvillanuevaemerson@gmail.com",
    "Phone: +51 913 564 453",
  ];
  for (const value of values) {
    await social.getByRole("link", { name: value }).hover();
    await expect(page.getByRole("tooltip", { name: value })).toBeVisible();
  }
  await expect(social.getByRole("link", { name: /^Phone/ })).toHaveAttribute("href", "tel:+51913564453");
});

test("hero presents AI as the leading layer and shows the AI path", async ({ page }) => {
  const hero = page.locator("#top");
  await expect(hero.getByText("Emerson Perales", { exact: true })).toBeVisible();
  await expect(hero.getByRole("heading", { level: 1 })).toContainText("Smart products.");
  await expect(hero.getByRole("button", { name: /^AI/ })).toHaveAttribute("aria-pressed", "true");
  await expect(hero.getByText("Building an AI agent")).toBeVisible();

  await hero.getByRole("button", { name: /^Data/ }).click();
  await expect(hero.locator("[data-layer='data'][data-active]")).toHaveCount(1);
  await expect(hero.locator("[data-layer='ai'][data-active]")).toHaveCount(0);
});
