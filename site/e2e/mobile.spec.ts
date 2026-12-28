import { expect, test } from "@playwright/test";
import { expectSteadyCareer } from "./support/careerMap";
import { switchLanguage } from "./support/language";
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

test("opening or reloading a section link lands on that section", async ({ page }) => {
  // Slow stats: they grow above the section after it is already in place.
  await page.route("**/data/stats.json", async (route) => {
    await new Promise((r) => setTimeout(r, 800));
    await route.fallback();
  });
  for (const id of ["experience"]) {
    const top = () => page.locator(`#${id}`).evaluate((e) => Math.round(e.getBoundingClientRect().top));
    await page.goto(`./?${id}#${id}`); // the query makes it a full page load
    for (const visit of ["open", "reload"]) {
      if (visit === "reload") await page.reload();
      await expect(page.getByTestId("period-view")).toBeAttached();
      await expect.poll(top, { message: `${visit} #${id}` }).toBeGreaterThanOrEqual(0);
      await expect.poll(top, { message: `${visit} #${id}` }).toBeLessThanOrEqual(80); // right below the fixed header
    }
  }
});

test("career map keeps its size on the phone", async ({ page }) => expectSteadyCareer(page));

test("the window with all the certificates fits the phone", async ({ page }) => {
  await page.unrouteAll({ behavior: "ignoreErrors" });
  await mockData(page, { certificationCount: 9 });
  await page.reload();
  await page.getByRole("button", { name: "Show all" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByTestId("certificate")).toHaveCount(9);
  const box = await dialog.boundingBox();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(page.viewportSize()!.width);
  await dialog.getByTestId("certificate").last().scrollIntoViewIfNeeded();
  await expect(dialog.getByTestId("certificate").last()).toBeInViewport();
});

test("in Spanish the page also fits the phone and the project card stays in place", async ({ page }) => {
  await switchLanguage(page, "Español");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Problemas reales.");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  await expectSteadyCard(page);
});

test("the menu is always at the bottom, goes to each section and marks it, in every language", async ({ page }) => {
  const nav = page.getByTestId("bottom-nav");
  await expect(nav.locator("[aria-current]")).toHaveText("Home");
  for (const language of ["English", "Español"] as const) {
    await switchLanguage(page, language);
    for (const id of ["about", "projects", "experience"]) {
      const link = nav.locator(`a[href="#${id}"]`);
      await link.tap();
      await expect(link).toHaveAttribute("aria-current", "true");
      await expect(nav.locator("[aria-current]")).toHaveCount(1);
      await expect(page.locator(`#${id}-title`)).toBeInViewport();
      const box = (await nav.boundingBox())!;
      expect(Math.round(box.y + box.height)).toBe(page.viewportSize()!.height);
    }
    await nav.locator('a[href="#top"]').tap();
    await expect(nav.locator("[aria-current]")).toHaveAttribute("href", "#top");
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    const cut = await nav.locator("a").evaluateAll((links) => links.filter((l) => l.scrollWidth > l.clientWidth).length);
    expect(cut, "names that do not fit").toBe(0);
  }
});

test("the narrowest phones fit the page and see both bars whole", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 600 });
  for (const language of ["English", "Español"] as const) {
    await switchLanguage(page, language);
    // Wider content makes the browser zoom out, so the window ends up larger than the screen.
    await expect.poll(() => page.evaluate(() => window.innerWidth)).toBe(320);
    const cut = await page.getByTestId("bottom-nav").locator("a").evaluateAll((links) => links.filter((l) => l.scrollWidth > l.clientWidth).length);
    expect(cut, "names that do not fit").toBe(0);
    const message = page.getByTestId("message-card").getByRole("textbox", { name: /Message|Mensaje/ });
    expect(await message.evaluate((e) => e.scrollHeight <= e.clientHeight), "the whole message in sight").toBe(true);
    const address = page.getByTestId("message-card").getByText("peralesvillanuevaemerson@gmail.com");
    expect((await address.boundingBox())!.height, "the address in one line").toBeLessThan(30);
  }
});

test("More opens the other sections, from the menu to the middle of the screen", async ({ page }) => {
  const nav = page.getByTestId("bottom-nav");
  const more = nav.getByRole("button", { name: "More" });
  const panel = page.getByRole("dialog");
  const height = page.viewportSize()!.height;
  await expect(nav.locator("a, button")).toHaveCount(5);

  for (const name of ["Stats", "Education", "Contact"]) {
    await more.tap();
    await expect(more).toHaveAttribute("aria-expanded", "true");
    await expect.poll(async () => Math.round((await panel.boundingBox())!.y)).toBe(Math.round(height / 2));
    expect(Math.round((await panel.boundingBox())!.y + (await panel.boundingBox())!.height)).toBe(Math.round((await nav.boundingBox())!.y));
    await panel.getByRole("link", { name }).tap();
    await expect(panel).toBeHidden();
    await expect(page.locator(`#${name.toLowerCase()}-title`)).toBeInViewport();
    await expect(more).toHaveAttribute("data-current", "true");
  }

  await more.tap(); // a second tap closes it, and so does going to another section
  await expect(panel).toBeVisible();
  await more.tap();
  await expect(panel).toBeHidden();
  await more.tap();
  await nav.getByRole("link", { name: "Projects" }).tap();
  await expect(panel).toBeHidden();
  await expect(page.locator("#projects-title")).toBeInViewport();
});

test("with little height, the panel of More scrolls", async ({ page }) => {
  await page.setViewportSize({ width: 740, height: 360 });
  await page.getByTestId("bottom-nav").getByRole("button", { name: "More" }).tap();
  const list = page.getByTestId("more-sections");
  expect(await list.evaluate((e) => e.scrollHeight > e.clientHeight)).toBe(true);
  await list.getByRole("link", { name: "Contact" }).tap();
  await expect(page.locator("#contact-title")).toBeInViewport();
});

test("tapping a contact icon opens its card inside the screen; tapping outside closes it", async ({ page }) => {
  const icons = page.locator("#top").getByRole("navigation", { name: "Social links" });
  for (const name of ["GitHub", "LinkedIn", "Phone"]) {
    await icons.getByRole("button", { name }).tap();
    const card = page.getByRole("dialog", { name: new RegExp(`^${name}`) });
    await expect(card.getByRole("button", { name: "Copy" })).toBeInViewport({ ratio: 1 });
    await expect(card.getByRole("link")).toBeInViewport({ ratio: 1 });
    await expect(page.getByRole("dialog")).toHaveCount(1);
  }
  await page.getByRole("heading", { level: 1 }).tap();
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
