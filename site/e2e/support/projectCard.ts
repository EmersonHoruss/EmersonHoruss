import { expect, type Page } from "@playwright/test";
import { mockData } from "./mockData";

/** Position of every part of the project card, relative to the card. */
const layout = (page: Page) =>
  page.getByTestId("project-detail").evaluate((card) => {
    const top = card.getBoundingClientRect().top;
    const parts = [...card.querySelectorAll("[data-slot]")].map((e) => [e.getAttribute("data-slot"), Math.round(e.getBoundingClientRect().top - top)]);
    return JSON.stringify({ height: Math.round(card.getBoundingClientRect().height), parts });
  });

/** Nothing in the card may move between projects, nor with a one-line or an endless description. */
export async function expectSteadyCard(page: Page) {
  const seen = new Set<string>();
  const options = page.getByTestId("project-option");
  await expect(options).toHaveCount(4);
  for (const option of await options.all()) {
    await option.click();
    seen.add(await layout(page));
    const note = page.getByTestId("project-note");
    expect(await note.evaluate((e) => e.scrollHeight <= e.clientHeight && e.scrollWidth <= e.clientWidth), "note is cut").toBe(true);
  }
  for (const longDescription of ["Short.", "Long text. ".repeat(80)]) {
    await page.unrouteAll({ behavior: "ignoreErrors" });
    await mockData(page, { longDescription });
    await page.reload();
    await expect(page.getByTestId("project-description")).toBeVisible();
    seen.add(await layout(page));
  }
  expect([...seen]).toHaveLength(1);
}
