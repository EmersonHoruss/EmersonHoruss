import { expect, test, type Page } from "@playwright/test";
import { switchLanguage } from "./support/language";
import { mockData } from "./support/mockData";
import { expectSteadyCard } from "./support/projectCard";

test.use({ locale: "es-PE" }); // the browser's language never decides: the site starts in English

test.beforeEach(async ({ page }) => {
  await mockData(page);
  await page.goto("./");
});

async function expectLanguage(page: Page, expected: { code: string; heading: string; title: RegExp; cv: RegExp; download: string }) {
  await expect(page.locator("html")).toHaveAttribute("lang", expected.code);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(expected.heading);
  await expect(page).toHaveTitle(expected.title);
  await expect(page.locator("header button svg[data-flag]")).toHaveAttribute("data-flag", expected.code);
  const cvs = page.getByRole("link", { name: expected.download });
  await expect(cvs).toHaveCount(2); // header and hero
  for (const cv of await cvs.all()) await expect(cv).toHaveAttribute("href", expected.cv);
}

const ENGLISH = { code: "en", heading: "Real problems.", title: /Full Stack Developer/, cv: /_EN\.pdf$/, download: "Download CV" };
const SPANISH = { code: "es", heading: "Problemas reales.", title: /Desarrollador Full Stack/, cv: /_ES\.pdf$/, download: "Descargar CV" };

test("starts in English; the flag changes texts, content and CV, and the choice is remembered", async ({ page }) => {
  await expectLanguage(page, ENGLISH);
  await switchLanguage(page, "Español");
  await expectLanguage(page, SPANISH);
  await page.reload();
  await expectLanguage(page, SPANISH);
  await switchLanguage(page, "English");
  await expectLanguage(page, ENGLISH);
});

test("the CV of each language is a real file", async ({ page }) => {
  for (const language of ["English", "Español"] as const) {
    await switchLanguage(page, language);
    const cv = page.getByRole("link", { name: language === "English" ? "Download CV" : "Descargar CV" }).first();
    await expect(cv).toHaveAttribute("href", language === "English" ? /_EN/ : /_ES/);
    const [download] = await Promise.all([page.waitForEvent("download"), cv.click()]);
    expect(download.suggestedFilename()).toMatch(language === "English" ? /_EN\.pdf$/ : /_ES\.pdf$/);
    expect(await download.failure()).toBeNull();
  }
});

test("changing the language keeps what the visitor had chosen", async ({ page }) => {
  await page.getByTestId("project-option").nth(1).click();
  await page.getByRole("button", { name: /^Latidos Care/ }).click();
  await page.getByRole("combobox", { name: "Period" }).click();
  await page.getByRole("option", { name: "2024", exact: true }).click();

  await switchLanguage(page, "Español");
  await expect(page.getByTestId("project-detail").getByRole("heading", { level: 3 })).toHaveText("ADYSA");
  await expect(page.getByTestId("job").filter({ visible: true })).toContainText("Oct 2025 — Sep 2026 · 1 año");
  await expect(page.getByRole("combobox", { name: "Periodo" })).toHaveValue("2024");
  await expect(page.getByRole("button", { name: "Rango de fechas" })).toContainText(/ene\.? 2024 – dic\.? 2024/);
});

test("in Spanish nothing moves in the project card, and the menu fits next to the CV", async ({ page }) => {
  await switchLanguage(page, "Español");
  await expectSteadyCard(page);
  await page.setViewportSize({ width: 1000, height: 800 }); // the narrowest width with the whole menu
  const header = page.getByRole("banner");
  expect(await header.evaluate((e) => e.scrollWidth <= e.clientWidth)).toBe(true);
  const cut = await header.locator("nav a, button, a[download]").evaluateAll((all) => all.filter((e) => {
    const [box, bar] = [e.getBoundingClientRect(), e.closest("header")!.getBoundingClientRect()];
    return box.top < bar.top || box.bottom > bar.bottom || box.right > bar.right;
  }).length);
  expect(cut, "parts of the header out of it").toBe(0);
  const lines = await header.locator("nav a").evaluateAll((links) => new Set(links.map((l) => l.getBoundingClientRect().top)).size);
  expect(lines, "every link in the same line").toBe(1);
});
