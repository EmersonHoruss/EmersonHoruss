import { expect, test } from "@playwright/test";
import { mockData } from "./support/mockData";

test.beforeEach(async ({ page }) => {
  await mockData(page);
  await page.goto("./");
});

test("projects become a swipeable carousel on phones", async ({ page }) => {
  const carousel = page.getByRole("region", { name: "Featured projects" }).or(page.locator("[aria-label='Featured projects']"));
  await expect(carousel.first()).toBeVisible();

  const visible = await page.locator("#projects article").evaluateAll((els) =>
    els.filter((e) => {
      const r = e.getBoundingClientRect();
      return r.left >= 0 && r.right <= window.innerWidth;
    }).length,
  );
  expect(visible).toBe(1);

  const indicators = page.locator("#projects .mantine-Carousel-indicator");
  await expect(indicators).toHaveCount(4);
  await indicators.nth(2).click();
  const third = page.locator("#projects article").nth(2);
  await expect
    .poll(() => third.evaluate((el) => { const r = el.getBoundingClientRect(); return r.left >= 0 && r.right <= window.innerWidth; }))
    .toBe(true);
});

test("page does not scroll horizontally", async ({ page }) => {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test("theme toggle stays reachable on small screens", async ({ page }) => {
  await expect(page.getByRole("button", { name: /Switch to (day|night) mode/ })).toBeVisible();
});
