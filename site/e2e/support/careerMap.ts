import { expect, type Page } from "@playwright/test";

/** Walks the whole career with the buttons: one job at a time, in a card that never changes its height. */
export async function expectSteadyCareer(page: Page) {
  const bars = page.getByTestId("career-bar");
  const card = page.getByTestId("job-card");
  const visibleJob = page.getByTestId("job").filter({ visible: true });
  const heights = new Set<number>();
  await expect(bars).toHaveCount(5);
  await card.scrollIntoViewIfNeeded();
  for (let i = 4; i >= 0; i--) {
    await expect(bars.nth(i)).toHaveAttribute("aria-pressed", "true");
    await expect(card).toContainText(`${i + 1} of 5`);
    await expect(visibleJob).toHaveCount(1);
    heights.add(await card.evaluate((e) => e.offsetHeight));
    if (i) await card.getByRole("button", { name: "Earlier" }).click();
  }
  expect([...heights]).toHaveLength(1);
  await expect(card.getByRole("button", { name: "Earlier" })).toBeDisabled();

  const names = await bars.evaluateAll((rows) => rows.filter((row) => {
    const box = row.lastElementChild!.firstElementChild!.getBoundingClientRect();
    const bar = row.firstElementChild!.getBoundingClientRect();
    const outer = row.getBoundingClientRect();
    return box.left < outer.left - 1 || box.right > outer.right + 1 || (box.left < bar.right && box.right > bar.left);
  }).length);
  expect(names, "names cut or on top of their bar").toBe(0);
}
