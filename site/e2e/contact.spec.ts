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
  const heights = new Set<number>();
  for (const [reason, subject, text] of [["A full-time role", "Full-time role", /Company:/], ["A freelance project", "Freelance project", /What it should do:/], ["Just saying hi", "Hi from your portfolio", /say hi/]] as const) {
    await contact.getByRole("button", { name: reason }).click();
    await expect(message).toHaveValue(text);
    await expect(page.getByTestId("message-card")).toContainText(subject);
    const chat = new URL((await contact.getByRole("link", { name: "Send WhatsApp" }).getAttribute("href"))!);
    expect(chat.origin + chat.pathname).toBe("https://wa.me/51913564453");
    expect(chat.searchParams.get("text")).toBe(await message.inputValue());
    expect(await message.evaluate((e) => e.scrollHeight <= e.clientHeight), "message is cut").toBe(true);
    heights.add(await page.getByTestId("message-card").evaluate((e) => (e as HTMLElement).offsetHeight));
  }
  expect([...heights]).toHaveLength(1);
});

test("Email me, at the top of the page, leads to the contact section", async ({ page }) => {
  await page.locator("#top").getByRole("link", { name: "Email me" }).click();
  await expect(page.locator("#contact-title")).toBeInViewport();
});

test("what the visitor writes is kept and copied", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const contact = page.locator("#contact");
  const message = contact.getByRole("textbox", { name: /Message|Mensaje/ });
  await message.fill("Hello & welcome: 100%?");
  await expect(contact.getByRole("link", { name: "Send WhatsApp" })).toHaveAttribute("href", /text=Hello%20%26%20welcome%3A%20100%25%3F$/);
  await contact.getByRole("button", { name: "Copy message" }).click();
  await expect(contact.getByRole("button", { name: "Copied" })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("Hello & welcome: 100%?");

  await contact.getByRole("button", { name: "Just saying hi" }).click();
  await switchLanguage(page, "Español");
  await expect(message).toHaveValue(/^Hola, Emerson:/); // not edited: follows the language
  await contact.getByRole("button", { name: "Un puesto de trabajo" }).click();
  await expect(message).toHaveValue("Hello & welcome: 100%?");
});

test("the message is sent from the page, and nothing moves while it happens", async ({ page }) => {
  const card = page.getByTestId("message-card");
  const send = card.getByRole("button", { name: "Send email" });
  const height = () => card.evaluate((e) => (e as HTMLElement).offsetHeight);
  const before = await height();
  const requests: string[] = [];
  page.on("request", (r) => r.url().includes("web3forms") && requests.push(r.postDataBuffer()!.toString("utf8")));

  for (const address of ["", "someone", "someone@company"]) {
    await card.getByRole("textbox", { name: "Your email" }).fill(address);
    await send.click();
    await expect(card.getByRole("status")).toHaveText("Write your email, so I can reply.");
  }
  await card.getByRole("textbox", { name: "Your email" }).fill("recruiter@example.com");
  await expect(card.getByRole("status")).toHaveText("");
  await send.click();
  await expect(card.getByRole("status")).toHaveText("Message sent. Thank you!");
  await expect(send).toBeDisabled(); // not twice
  expect(await height()).toBe(before);

  expect(requests).toHaveLength(1);
  for (const text of ["test-key", "recruiter@example.com", "Full-time role", "Company:"]) expect(requests[0]).toContain(text);

  await card.getByRole("textbox", { name: "Message" }).fill("Another one");
  await expect(send).toBeEnabled();
});

test("when it cannot be sent, the visitor keeps the message and has other ways", async ({ page }) => {
  await page.unrouteAll({ behavior: "ignoreErrors" });
  await mockData(page, { mailDown: true });
  const card = page.getByTestId("message-card");
  await card.getByRole("textbox", { name: "Your email" }).fill("recruiter@example.com");
  await card.getByRole("textbox", { name: "Message" }).fill("Important");
  await card.getByRole("button", { name: "Send email" }).click();
  await expect(card.getByRole("status")).toContainText("could not be sent");
  await expect(card.getByRole("link", { name: "your own email" })).toHaveAttribute("href", /subject=Full-time%20role&body=Important$/);
  await expect(card.getByRole("textbox", { name: "Message" })).toHaveValue("Important");
  await expect(card.getByRole("button", { name: "Send email" })).toBeEnabled();
});

test("a bot that fills in the hidden field sends nothing", async ({ page }) => {
  let sent = 0;
  page.on("request", (r) => r.url().includes("web3forms") && sent++);
  const card = page.getByTestId("message-card");
  await card.getByRole("textbox", { name: "Your email" }).fill("bot@example.com");
  await card.locator("input[name=website]").evaluate((e: HTMLInputElement) => (e.value = "http://example.com"));
  await card.getByRole("button", { name: "Send email" }).click();
  await page.waitForTimeout(300);
  expect(sent).toBe(0);
});
