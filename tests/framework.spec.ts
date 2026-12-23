import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("the Method section leads to both downloads and the installation guide", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await page.locator('#method a[href="/framework/"]').click();
  await expect(page).toHaveURL(/\/framework\/$/);
  await expect(page.locator("h1")).toContainText(
    "Agentic Organization Framework",
  );
  const downloads = page.locator("a[download]");
  await expect(downloads).toHaveCount(2);
  for (const download of await downloads.all()) {
    const href = await download.getAttribute("href");
    expect(href).toMatch(/^\/downloads\/.+\.pdf$/);
    const response = await request.get(href ?? "");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/pdf");
    expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
  }
  await page.getByRole("link", { name: "Install the plugin" }).click();
  await expect(page).toHaveURL(/#install$/);
  await expect(page.locator("#install")).toBeInViewport();
  await page.getByRole("link", { name: "Update the plugin" }).click();
  await expect(page).toHaveURL(/#update$/);
  await expect(page.locator("#update")).toBeInViewport();
});

test("both plugin routes are keyboard-accessible and copy the exact command text", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (text: string) => {
          document.body.dataset.copied = text;
        },
      },
    });
  });
  await page.goto("/framework/");
  for (const summary of await page.locator("summary").all()) {
    await summary.focus();
    await page.keyboard.press("Enter");
  }
  const snippets = page.locator("[data-snippet]");
  await expect(snippets).toHaveCount(7);
  expect(await page.locator("#update [data-snippet] code").allTextContents()).toEqual([
    "git pull --ff-only origin main",
    "codex plugin add agentic-org@irl-labs\ncodex plugin list",
    "claude plugin marketplace update irl-labs\nclaude plugin update agentic-org@irl-labs\nclaude plugin list",
  ]);
  await expect(snippets.nth(1)).toContainText(
    "codex plugin add agentic-org@irl-labs",
  );
  await expect(snippets.nth(2)).toContainText(
    "claude plugin install agentic-org@irl-labs",
  );
  for (const snippet of await snippets.all()) {
    const text = await snippet.locator("code,p").textContent();
    await snippet.getByRole("button").click();
    await expect(snippet.getByRole("status")).toHaveText("Copied");
    expect(await page.locator("body").getAttribute("data-copied")).toBe(text);
  }
  expect(
    (await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id),
  ).toEqual([]);
});

test("the guide works without the clipboard API or JavaScript", async ({
  browser,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto("/framework/");
  await page.locator("summary").first().click();
  await expect(page.getByText(/codex plugin marketplace/)).toBeVisible();
  await expect(page.locator("button:visible")).toHaveCount(0);
  await page.close();
});

test("the title and expanded instructions fit from 320px to desktop", async ({
  page,
}) => {
  await page.goto("/framework/");
  await page.evaluate(() => document.fonts.ready);
  for (const summary of await page.locator("summary").all())
    await summary.click();
  for (const width of [320, 375, 390, 768, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    expect(
      await page
        .locator("h1")
        .evaluate((heading) => heading.scrollWidth <= heading.clientWidth + 1),
    ).toBe(true);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: `reports/framework-${width}.png`,
      fullPage: true,
    });
  }
});
