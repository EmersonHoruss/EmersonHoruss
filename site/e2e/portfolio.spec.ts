import { expect, test } from "@playwright/test";
import { expectSteadyCareer } from "./support/careerMap";
import { mockData } from "./support/mockData";
import { expectSteadyCard } from "./support/projectCard";

test.beforeEach(async ({ page }) => {
  await mockData(page);
  await page.goto("./");
});

test("renders every section", async ({ page }) => {
  await expect(page).toHaveTitle(/Emerson/);
  for (const id of ["about", "projects", "stats", "experience", "education", "contact"]) {
    await expect(page.locator(`section#${id}`)).toBeVisible();
  }
  await expect(page.getByTestId("job").filter({ visible: true })).toContainText("Adysa"); // the current job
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

test("overview splits everything into public and private", async ({ page }) => {
  const overview = page.getByTestId("stats-overview");
  await expect(overview.getByRole("row", { name: /^Repositories/ })).toHaveText(/3\s*1\s*4$/);
  await expect(overview.getByRole("row", { name: /^Stars/ })).toHaveText(/3\s*1\s*4$/);
  expect(await overview.getByTestId("language-legend-item").count()).toBeGreaterThan(1);
});

test("selected period: every number, stars included, shows its public and private part", async ({ page }) => {
  const view = page.getByTestId("period-view");
  await expect(view).toHaveAttribute("data-period", "12m");
  const tiles = view.getByTestId("stat-tile");
  await expect(tiles).toHaveCount(4);
  for (const tile of await tiles.all()) {
    const [total, , pub, priv] = (await tile.innerText()).split(/\n+/).map((t) => Number(t.replace(/\D/g, "")));
    expect(pub + priv).toBe(total);
  }
  await expect(tiles.filter({ hasText: "Stars earned" })).toContainText(/1 public\s*1 private/);
});

test("hovering a bar shows commits and pull requests by visibility", async ({ page }) => {
  const chart = page.getByTestId("period-view").locator(".recharts-surface").first();
  await chart.scrollIntoViewIfNeeded();
  await chart.hover();
  const tooltip = page.getByTestId("chart-tooltip");
  await expect(tooltip).toBeVisible();
  for (const text of ["Commits", "PRs", "Public", "Private", "2026"]) await expect(tooltip).toContainText(text);
});

test("period list offers shortcuts and every year; long periods are drawn per year", async ({ page }) => {
  const view = page.getByTestId("period-view");
  const overview = await page.getByTestId("stats-overview").innerText();
  const pick = async (name: string) => {
    await page.getByRole("combobox", { name: "Period" }).click();
    await page.getByRole("option", { name, exact: true }).click();
  };

  await pick("2024");
  await expect(view).toHaveAttribute("data-period", "2024");
  await expect(view).toContainText("Contributions per month");
  await expect(page.getByRole("button", { name: "Date range" })).toContainText("Jan 2024 – Dec 2024");

  await pick("All time");
  await expect(view).toContainText("Contributions per year");
  expect(await page.getByTestId("stats-overview").innerText()).toBe(overview); // the overview never changes
});

test("overview and period columns always end at the same height", async ({ page }) => {
  const gap = () => page.evaluate(() => {
    const bottom = (id: string) => document.querySelector(`[data-testid="${id}"]`)!.getBoundingClientRect().bottom;
    return Math.abs(bottom("stats-overview") - bottom("period-view"));
  });
  for (const name of ["2022", "All time", "Last 12 months"]) {
    await page.getByRole("combobox", { name: "Period" }).click();
    await page.getByRole("option", { name, exact: true }).click();
    await expect.poll(gap).toBeLessThanOrEqual(1);
  }
});

test("any range of months can be picked in the calendar", async ({ page }) => {
  await page.getByRole("button", { name: "Date range" }).click();
  const month = (name: string) => page.getByRole("dialog").getByRole("button", { name, exact: true });
  await month("Mar").click();
  await month("Aug").click();
  await expect(page.getByTestId("period-view")).toHaveAttribute("data-period", "custom");
  await expect(page.getByRole("button", { name: "Date range" })).toContainText("Mar 2026 – Aug 2026");
  await expect(page.getByRole("combobox", { name: "Period" })).toHaveValue("Custom range");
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

test("projects are found by name, description or technology", async ({ page }) => {
  const search = page.getByRole("searchbox", { name: "Search projects" });
  const options = page.getByTestId("project-option");
  const detail = page.getByTestId("project-detail");
  await expect(options).toHaveCount(4);

  for (const [query, name] of [["adysa", "ADYSA"], ["OFFLINE", "ADYSA"], ["postgresql", "COREX ERP"], ["monaco spring", "CODEAD"]]) {
    await search.fill(query);
    await expect(options).toHaveCount(1);
    await expect(detail.getByRole("heading", { level: 3 })).toHaveText(name);
  }

  await search.fill("zzz");
  await expect(options).toHaveCount(0);
  await page.getByRole("button", { name: "Clear search" }).click();
  await expect(options).toHaveCount(4);
});

test("a long project list scrolls inside its own box", async ({ page }) => {
  const height = () => page.getByTestId("projects-layout").evaluate((e) => e.getBoundingClientRect().height);
  const before = await height();
  await page.unrouteAll({ behavior: "ignoreErrors" });
  await mockData(page, { projectCount: 12 });
  await page.reload();
  await expect(page.getByTestId("project-option")).toHaveCount(12);
  expect(await height()).toBe(before);
  expect(await page.getByTestId("project-list").evaluate((e) => e.scrollHeight > e.clientHeight)).toBe(true);
});

test("architecture opens in a large window", async ({ page }) => {
  await page.getByRole("button", { name: "Architecture" }).click();
  const dialog = page.getByRole("dialog", { name: /CODEAD/ });
  for (const part of ["Editor", "Generator", "Output", "WebSocket"]) await expect(dialog.getByText(part, { exact: true })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("a private repository explains itself; every other link opens normally", async ({ page, context }) => {
  const detail = page.getByTestId("project-detail");
  await expect(detail.getByRole("link", { name: /Demo/ })).toHaveAttribute("href", /youtube/);
  await expect(detail.getByRole("link", { name: /Backend/ })).toHaveAttribute("href", /CODEAD-backend/);

  const message = page.getByText("This repository is private");
  await detail.getByRole("button", { name: /Frontend/ }).click();
  await expect(message).toBeVisible();
  await expect(page.getByRole("link", { name: /I have access/ })).toHaveAttribute("href", /editor-with-web-pack/);
  expect(context.pages()).toHaveLength(1);

  await page.keyboard.press("Escape");
  await expect(message).toBeHidden();
});

test("hovering a truncated description reveals the full text", async ({ page }) => {
  const long = "A deliberately long description. ".repeat(12).trim();
  await page.unrouteAll({ behavior: "ignoreErrors" });
  await mockData(page, { longDescription: long });
  await page.reload();

  const description = page.getByTestId("project-description");
  await expect(description).toHaveText(long);
  expect(await description.evaluate((el) => el.scrollHeight > el.clientHeight + 1), "text is clamped").toBe(true);

  await description.hover();
  await expect(page.getByRole("tooltip")).toHaveText(long);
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

test("about me says how far Peru is from New York, daylight saving included", async ({ page }) => {
  const about = page.locator("#about");
  for (const [day, distance] of [["2026-01-15", "same time as New York"], ["2026-07-15", "1 hour from New York"]]) {
    await page.clock.setFixedTime(new Date(`${day}T12:00:00Z`));
    await page.reload();
    await expect(about.getByTestId("fact").filter({ hasText: "Chiclayo, Peru" })).toContainText(`UTC−5, ${distance}`);
  }
  await expect(about.getByTestId("fact")).toHaveCount(4);
  await expect(about.getByRole("list")).toHaveCount(4); // every technology group is still there
});

test("a certificate opens in large from its image; only the link goes to the original", async ({ page }) => {
  const certificates = page.getByTestId("certificate");
  await expect(certificates).toHaveCount(4);
  await expect(certificates.nth(2)).toContainText("331 hours");
  await expect(certificates.nth(2).getByRole("link")).toHaveAttribute("href", /alura\.com/);
  await expect(certificates.nth(2).getByRole("link")).toHaveText(/^Verify/);

  const dialog = page.getByRole("dialog");
  await certificates.first().getByText("AZ-900 Azure Fundamentals").click();
  await expect(dialog).toBeHidden();

  await page.getByRole("button", { name: "Open image: AZ-900" }).click();
  await expect(dialog).toContainText("AZ-900 Azure Fundamentals");
  await expect(dialog).toContainText("1 of 4");
  await expect(dialog.getByRole("button", { name: "See all certificates" })).toHaveCount(0); // the page already shows them
  for (const name of ["Full Stack Open", "Oracle Next Education", "English Speaking Level Test"]) {
    await dialog.getByRole("button", { name: "Next" }).click();
    await expect(dialog.getByRole("heading", { name })).toBeVisible();
    await expect.poll(() => dialog.locator("img").evaluate((e: HTMLImageElement) => e.naturalWidth)).toBeGreaterThan(0);
  }
  await expect(dialog.getByRole("button", { name: "Next" })).toBeDisabled();
  await expect(dialog.getByRole("link", { name: /Verify certificate/ })).toHaveAttribute("href", /smalltalk2\.me/);
});

test("the list has four places; with more certificates, the fourth one shows all of them", async ({ page }) => {
  const certificates = page.locator("#education").getByTestId("certificate");
  const button = page.getByRole("button", { name: "Show all" });
  for (const { count, visible, more } of [{ count: 4, visible: 4 }, { count: 5, visible: 3, more: "+2" }, { count: 9, visible: 3, more: "+6" }]) {
    await page.unrouteAll({ behavior: "ignoreErrors" });
    await mockData(page, { certificationCount: count });
    await page.reload();
    await expect(certificates).toHaveCount(visible);
    await expect(page.locator("#education").getByTestId("certificate-image")).toHaveCount(4);
    await expect(page.getByTestId("certificate-count")).toHaveText(String(count));
    const raised = await page.getByTestId("certificate-count").evaluate((e) => e.getBoundingClientRect().top < e.parentElement!.getBoundingClientRect().top);
    expect(raised, "count beside the title, slightly above").toBe(true);
    await expect(button).toHaveCount(more ? 1 : 0);
    if (more) await expect(button).toContainText(more);
  }
  await button.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByTestId("certificate")).toHaveCount(9);
  await dialog.getByRole("button", { name: "Open image: Certificate 8" }).click();
  await expect(dialog).toContainText("8 of 9");
  await dialog.getByRole("button", { name: "See all certificates" }).click();
  await expect(dialog.getByTestId("certificate")).toHaveCount(9);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("contact icons show their value on hover, to copy it or to use it", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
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
    await social.getByRole("button", { name: value }).hover();
    await expect(page.getByRole("dialog", { name: value })).toBeVisible();
    await expect(page.getByRole("dialog")).toHaveCount(1);
  }
  const phone = page.getByRole("dialog", { name: /^Phone/ });
  await expect(phone.getByRole("link", { name: "Call" })).toHaveAttribute("href", "tel:+51913564453");
  await phone.getByRole("button", { name: "Copy" }).click();
  await expect(phone.getByRole("button", { name: "Copied" })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("+51 913 564 453");
  await page.mouse.move(0, 0);
  await expect(phone).toBeHidden();

  // With the keyboard: Enter goes into the card and Escape comes back to the icon.
  const github = social.getByRole("button", { name: /^GitHub/ });
  await github.press("Enter");
  const card = page.getByRole("dialog", { name: /^GitHub/ });
  await expect(card.getByRole("button", { name: "Copy" })).toBeFocused();
  await expect(card.getByRole("link", { name: "Open" })).toHaveAttribute("href", "https://github.com/EmersonHoruss");
  await page.keyboard.press("Escape");
  await expect(card).toBeHidden();
  await expect(github).toBeFocused();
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

test("project card keeps every part in place", async ({ page }) => expectSteadyCard(page));

test("opening or reloading a section link lands on that section", async ({ page }) => {
  // Slow stats: they grow above the section after it is already in place.
  await page.route("**/data/stats.json", async (route) => {
    await new Promise((r) => setTimeout(r, 800));
    await route.fallback();
  });
  for (const id of ["projects","stats","experience"]) {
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

test("career map walks through the jobs with bars and buttons", async ({ page }) => {
  await expectSteadyCareer(page);
  await page.getByRole("button", { name: /^Latidos Care/ }).click();
  const job = page.getByTestId("job").filter({ visible: true });
  await expect(job).toContainText("Oct 2025 — Sep 2026 · 1 yr");
  await expect(job.getByRole("img", { name: "Claude Code" })).toBeVisible();
  await page.getByTestId("job-card").getByRole("button", { name: "Later" }).click();
  await expect(job).toContainText("Adysa");
  await expect(page.getByTestId("job-card").getByRole("button", { name: "Later" })).toBeDisabled();
});

test("every window looks the same", async ({ page }) => {
  await page.unrouteAll({ behavior: "ignoreErrors" });
  await mockData(page, { certificationCount: 9 });
  await page.reload();
  const looks = new Set<string>();
  for (const name of ["Architecture", "Show all", "Open image: Certificate 1"]) {
    await page.getByRole("button", { name }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    looks.add(await dialog.evaluate((e) => {
      const look = (el: Element, ...props: string[]) => props.map((p) => getComputedStyle(el).getPropertyValue(p));
      return JSON.stringify([
        (e as HTMLElement).offsetWidth,
        look(e, "background-color", "border-radius"),
        look(e.querySelector("header")!, "background-color", "padding"),
        look(e.querySelector("h2")!, "color", "font-size", "font-weight"),
        look(e.querySelector("header + div")!, "padding"),
      ]);
    }));
    await page.getByRole("button", { name: "Close window" }).click();
    await expect(dialog).toBeHidden();
  }
  expect([...looks]).toHaveLength(1);
});

test("the page scrolls below the header: nothing goes behind it, scrollbar included", async ({ page }) => {
  const header = (await page.getByRole("banner").boundingBox())!;
  const content = page.getByTestId("content");
  const box = (await content.boundingBox())!;
  expect(header.y).toBe(0);
  expect(box.y).toBe(header.height); // the box that has the scrollbar starts where the header ends
  expect(await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight)).toBe(0); // the page itself has none

  await page.keyboard.press("PageDown"); // without a click before
  await expect.poll(() => content.evaluate((e) => e.scrollTop)).toBeGreaterThan(200);
  await page.getByRole("navigation", { name: "Sections" }).getByRole("link", { name: "Education" }).click();
  await expect(page.getByRole("heading", { name: "Education", exact: true })).toBeInViewport();
  expect((await page.getByRole("banner").boundingBox())!.y).toBe(0);
  await page.getByRole("navigation", { name: "Sections" }).getByRole("link", { name: "Home" }).click();
  await expect.poll(() => content.evaluate((e) => e.scrollTop)).toBe(0);
});
