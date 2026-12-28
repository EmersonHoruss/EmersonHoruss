import { expect, test } from "@playwright/test";
import { mockData } from "./support/mockData";
import { expectSteadyCard } from "./support/projectCard";

test.beforeEach(async ({ page }) => {
  await mockData(page);
  await page.goto("./");
});

test("architecture window fits the phone", async ({ page }) => {
  await page.getByRole("button", { name: "Architecture" }).click();
  const box = await page.getByRole("dialog").boundingBox();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(page.viewportSize()!.width);
  const cut = await page.getByTestId("architecture-part").evaluateAll((parts) => parts.filter((e) => e.scrollHeight > e.clientHeight).length);
  expect(cut, "parts whose content does not fit").toBe(0);
});

test("page does not scroll horizontally", async ({ page }) => {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test("theme toggle stays reachable on small screens", async ({ page }) => {
  await expect(page.getByRole("button", { name: /Switch to (day|night) mode/ })).toBeVisible();
});

test("project card keeps every part in place", async ({ page }) => expectSteadyCard(page));
