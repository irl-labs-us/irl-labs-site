import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test.beforeEach(async ({ page }) => {
  await page.route("https://challenges.cloudflare.com/**", (route) =>
    route.fulfill({
      contentType: "application/javascript",
      body: "window.turnstile={render(el,o){this.o=o;o.callback('local');return 'test'},reset(){this.o.callback('new')}}",
    }),
  );
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
});
for (const width of [375, 390, 768, 1024, 1280, 1440]) {
  test(`layout ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.reload();
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(async () => {
      await Promise.all(
        [...document.images].map((i) => {
          i.loading = "eager";
          return i.decode();
        }),
      );
    });
    await page.screenshot({
      path: `reports/${width}.png`,
      fullPage: true,
    });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    expect(
      await page.evaluate(() =>
        // The map registration marks, contours and phone intentionally cross
        // their section edges. Keep content inside the viewport at every width.
        [
          ...document.querySelectorAll(
            "h1,h2,h3,p,summary,figcaption,article,section,a,button:not([hidden])",
          ),
        ]
          .filter((e) => {
            if (e.classList.contains("skip")) return false;
            const box = e.getBoundingClientRect();
            if (!box.width) return false;
            return (
              box.left < -1 ||
              box.right > innerWidth + 1 ||
              (!e.matches("article,section,button,a") &&
                e.scrollWidth > e.clientWidth + 1)
            );
          })
          .map((e) => e.textContent?.slice(0, 32)),
      ),
    ).toEqual([]);
    expect(
      await page.evaluate(() =>
        [...document.querySelectorAll('a[href^="#"]')].every((a) =>
          document.querySelector(a.getAttribute("href") ?? "#missing"),
        ),
      ),
    ).toBe(true);
    expect(
      await page.evaluate(() =>
        [...document.querySelectorAll<HTMLImageElement>(".snapshot img")].every(
          (i) =>
            Math.abs(i.width - (i.height * i.naturalWidth) / i.naturalHeight) <
            3,
        ),
      ),
    ).toBe(true);
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main$/);
    for (const trigger of await page.locator(".snapshot").all()) {
      await trigger.focus();
      await page.keyboard.press("Enter");
      await expect(page.getByRole("button", { name: "Close" })).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(trigger).toBeFocused();
      await trigger.click();
      await page
        .getByText("Close", { exact: true })
        .filter({ visible: true })
        .click();
      await expect(trigger).toBeFocused();
    }
  });
}
test("the opening links to the prototype and founder on desktop and mobile", async ({
  page,
}) => {
  const opening = page.locator(".opening");
  await expect(
    opening.getByRole("img", {
      name: /Dark map of Brooklyn with illustrative/,
    }),
  ).toBeVisible();
  const detail = opening.getByRole("button", { name: "Illustrative areas" });
  await detail.click();
  const overview = page.getByRole("dialog", { name: "Site Selector overview" });
  await expect(
    overview.getByRole("img", {
      name: /Dark map of Brooklyn with illustrative/,
    }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(detail).toBeFocused();
  await page.locator(".mast .logo").hover();
  await expect(page.locator(".mast .mark")).toHaveCSS("transform", "none");
  await expect(opening.locator("strong")).toHaveText(
    "mission-driven founders and small teams.",
  );
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    await opening.locator("p").first().innerText(),
  );
  await page.getByRole("link", { name: "About Angela" }).click();
  await expect(page).toHaveURL(/#story$/);
  await expect(page.locator("#story")).toBeInViewport();
  await page.setViewportSize({ width: 375, height: 812 });
  await opening.getByRole("link", { name: "Site Selector" }).click();
  await expect(page.locator("#site-selector")).toBeInViewport();
  await opening.getByRole("link", { name: /Angela, founder/ }).click();
  await expect(page.locator("#story")).toBeInViewport();
});

test("mobile menu, consulting details and Site Selector zoom", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const menu = page.getByRole("button", { name: "Menu" });
  await menu.click();
  await expect(page.locator("#nav a").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await menu.click();
  await page.getByRole("link", { name: "Consulting", exact: true }).click();
  await expect(page.locator("#services")).toBeInViewport();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  const detail = page.locator("#services details").nth(1);
  await detail.locator("summary").click();
  await expect(detail.locator("p").first()).toBeVisible();
  const shot = page.getByRole("button", {
    name: "Enlarge Site Selector screenshot",
  });
  await shot.click();
  const viewer = page.getByRole("dialog", { name: "Site Selector" });
  const map = viewer.getByRole("img", {
    name: /Brooklyn street map with illustrative contours.*foot traffic and competition/,
  });
  await expect(map).toBeVisible();
  await map.evaluate((image: HTMLImageElement) => image.decode());
  expect(await map.getAttribute("src")).toEqual(
    await shot.getAttribute("data-full"),
  );
  await viewer.getByRole("button", { name: "Zoom in" }).click();
  await expect(viewer.locator(".viewerBody")).toHaveClass(/magnified/);
  await viewer.getByRole("button", { name: "Fit image" }).click();
  await expect(viewer.locator(".viewerBody")).not.toHaveClass(/magnified/);
  await page.keyboard.press("Escape");
  await expect(shot).toBeFocused();
});

for (const path of ["/", "/framework/", "/privacy/", "/missing-page/"])
  test(`axe ${path}`, async ({ page }) => {
    await page.goto(path);
    const result = await new AxeBuilder({ page }).analyze();
    expect(
      result.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
    ).toEqual([]);
  });
test("inquiry", async ({ page }) => {
  let count = 0;
  await page.route("https://api.invalid/contact", async (route) => {
    count++;
    await new Promise((r) => setTimeout(r, 350));
    await route.fulfill({
      status: count === 1 ? 502 : 202,
      json: { accepted: count > 1 },
      headers: { "access-control-allow-origin": "*" },
    });
  });
  const submit = page.locator('#inquiry button[type="submit"]');
  await page
    .getByRole("combobox", { name: "What is this about?" })
    .selectOption("investor");
  await expect(page.getByLabel("Firm or fund")).toBeVisible();
  await submit.click();
  await expect(page.locator("#feedback")).toHaveText("Add your name.");
  await page.fill("[name=name]", "Test");
  await page.fill("[name=email]", "bad");
  await submit.click();
  await expect(page.locator("#feedback")).toContainText("email");
  await page.fill("[name=email]", "first.last&tag@example.org");
  await page.fill("textarea", "Hello");
  await submit.click();
  await expect(submit).toBeDisabled();
  await expect(page.locator("#feedback")).toContainText("try again");
  await expect(page.locator("textarea")).toHaveValue("Hello");
  await submit.click();
  await expect(page.locator("#feedback")).toContainText("Your message is in");
  expect(count).toBe(2);
});
test("internal routes, navigation and keyboard zoom dialog", async ({
  page,
}) => {
  await page.getByRole("link", { name: "Method", exact: true }).click();
  await expect(page).toHaveURL(/#method$/);
  for (const href of [
    "/privacy/",
    "/social.png",
    "/icon.svg",
    "/robots.txt",
    "/sitemap.xml",
  ]) {
    expect((await page.request.get(href)).ok()).toBe(true);
  }
  await page.locator(".snapshot").first().click();
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.map((v) => v.id)).toEqual([]);
});

test("Cloudflare static routing", async ({ request }) => {
  const missing = await request.get("/missing-page/");
  expect(missing.status()).toBe(404);
  expect(await missing.text()).toContain("Page not found");
  const privacy = await request.get("/privacy");
  expect(privacy.url()).toMatch(/privacy\/$/);
  expect(await privacy.text()).toContain("Cloudflare hosts");
  for (const path of [
    "/worker/src/index.ts",
    "/.env",
    "/contact",
    "/wrangler.jsonc",
  ]) {
    expect((await request.get(path)).status()).toBe(404);
  }
});
