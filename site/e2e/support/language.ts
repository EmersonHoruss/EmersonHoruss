import type { Page } from "@playwright/test";

/** Chooses a language with the flag of the header. */
export async function switchLanguage(page: Page, name: "English" | "Español") {
  await page.getByRole("button", { name: /^(Language|Idioma):/ }).click();
  await page.getByRole("menuitem", { name }).click();
}
