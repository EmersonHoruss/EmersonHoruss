import { expect, test } from "@playwright/test";
import { switchLanguage } from "./support/language";
import { mockData } from "./support/mockData";

test.beforeEach(async ({ page }) => {
  await mockData(page);
  await page.goto("./");
});

test("each reason writes its message, ready to send by email or WhatsApp", async ({ page }) => {
  const contact = page.locator("#contact");
  const message = contact.getByRole("textbox", { name: "Message" });
  const link = contact.getByRole("link", { name: "Send email" });
  const email = async () => {
    const url = new URL((await link.getAttribute("href"))!);
    return { to: url.pathname, subject: url.searchParams.get("subject"), body: url.searchParams.get("body")!.replace(/\r\n/g, "\n") };
  };
  const heights = new Set<number>();
  for (const [reason, subject, text] of [["A full-time role", "Full-time role", /Company:/], ["A freelance project", "Freelance project", /What it should do:/], ["Just saying hi", "Hi from your portfolio", /say hi/]] as const) {
    await contact.getByRole("button", { name: reason }).click();
    await expect(message).toHaveValue(text);
    expect(await email()).toEqual({ to: "peralesvillanuevaemerson@gmail.com", subject, body: await message.inputValue() });
    const chat = new URL((await contact.getByRole("link", { name: "Send WhatsApp" }).getAttribute("href"))!);
    expect(chat.origin + chat.pathname).toBe("https://wa.me/51913564453");
    expect(chat.searchParams.get("text")).toBe(await message.inputValue());
    expect(await message.evaluate((e) => e.scrollHeight <= e.clientHeight), "message is cut").toBe(true);
    heights.add(await page.getByTestId("message-card").evaluate((e) => (e as HTMLElement).offsetHeight));
  }
  expect([...heights]).toHaveLength(1);
});

test("what the visitor writes is kept, sent and copied", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const contact = page.locator("#contact");
  const message = contact.getByRole("textbox");
  await message.fill("Hello & welcome: 100%?");
  await expect(contact.getByRole("link", { name: "Send email" })).toHaveAttribute("href", /body=Hello%20%26%20welcome%3A%20100%25%3F$/);
  await contact.getByRole("button", { name: "Copy message" }).click();
  await expect(contact.getByRole("button", { name: "Copied" })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("Hello & welcome: 100%?");

  await contact.getByRole("button", { name: "Just saying hi" }).click();
  await switchLanguage(page, "Español");
  await expect(message).toHaveValue(/^Hola, Emerson:/); // not edited: follows the language
  await contact.getByRole("button", { name: "Un puesto de trabajo" }).click();
  await expect(message).toHaveValue("Hello & welcome: 100%?");
});
