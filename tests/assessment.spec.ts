import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { report } from "../src/data/shortlist-review";
import { valid } from "../worker/src/schema";

const mode = process.env.ASSESSMENT_PILOT ?? "open";
const url = "https://github.com/example/shortlist";
const task = "Save three locations and know when the save succeeds.";
const contact = "https://api.invalid/contact";

async function describeTask(page: Page) {
  await page.fill("#repository", url);
  await page.selectOption("#stage", "Beta");
  await page.selectOption("#focus", "Design and usability");
  await page.fill("#person", "A researcher");
  await page.fill("#task", task);
  await page.check("#authorized");
}
async function start(page: Page) {
  await page.goto("/assessment/");
  await describeTask(page);
  await page.locator("#scope button").click();
  await expect(page.locator("#confirmation h3")).toBeFocused();
}
async function checkAccessibility(page: Page) {
  const results = await new AxeBuilder({ page }).analyze();
  expect(
    results.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
  ).toEqual([]);
}

test.beforeEach(async ({ page }) => {
  await page.route("https://challenges.cloudflare.com/**", (route) =>
    route.fulfill({
      contentType: "application/javascript",
      body: "window.turnstile={render(el,o){this.o=o;o.callback('verified');return 'test'},reset(){this.o.callback('retry')}}",
    }),
  );
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (value: string) => {
          document.body.dataset.copied = value;
        },
      },
    });
  });
});

test("the opening offers a free review only while requests are open", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("header a[href='#contact']")).toBeVisible();
  const opening = page.locator(".opening");
  const review = opening.getByRole("link", { name: "Request a free human review" });
  if (mode !== "open") {
    await expect(review).toHaveCount(0);
    await expect(opening.locator("a[href='#contact']")).toBeVisible();
    return;
  }
  await page.evaluate(() => document.fonts.ready);
  for (const [width, height] of [[320, 640], [375, 812], [390, 844], [768, 1024], [1024, 768], [1280, 800], [1440, 900]]) {
    await page.setViewportSize({ width, height });
    await expect(review).toBeInViewport({ ratio: 1 });
    await expect(opening.getByText(/one task in your public GitHub project/)).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
  await review.press("Enter");
  await expect(page).toHaveURL(/\/assessment\/$/);
  await expect(page.getByRole("link", { name: "Request a review" })).toBeVisible();
});

test("Method and the guide link to one fictional, printable, downloadable report", async ({
  page,
  request,
}) => {
  for (const path of ["/", "/framework/"]) {
    await page.goto(path);
    await page.getByRole("link", { name: "What should I fix first?" }).click();
    await expect(page).toHaveURL(/\/assessment\/$/);
  }
  await page.getByRole("link", { name: "Read the sample report" }).click();
  await expect(page.locator("article")).toContainText("Fictional sample");
  await page.getByText("Jump to the prompt").click();
  await expect(page.locator("article h3:target")).toBeInViewport();
  await page.getByText("Copy agent prompt").click();
  const text = (await page.locator("blockquote").innerText()).trim();
  expect(await page.locator("body").getAttribute("data-copied")).toBe(text);
  const link = await page.locator("[download]").getAttribute("href");
  const file = await request.get(link ?? "");
  expect(file.ok()).toBe(true);
  const download = await file.text();
  expect(download).toContain(text);
  const visible = await page.locator("article").innerText();
  for (const item of Object.values(report).flat(2)) {
    expect(download).toContain(item);
    expect(visible.toLowerCase()).toContain(item.toLowerCase());
  }
  await checkAccessibility(page);
  await page.emulateMedia({ media: "print" });
  await expect(page.locator("aside")).toBeHidden();
  await expect(page.locator("blockquote")).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  for (const format of ["Letter", "A4"] as const) {
    const pdf = await page.pdf({
      path:
        format === "Letter"
          ? "reports/sample-report.pdf"
          : "reports/sample-report-a4.pdf",
      format,
      printBackground: true,
    });
    expect(
      pdf.toString("latin1").match(/\/Type\s*\/Page\b/g),
      format,
    ).toHaveLength(2);
  }
});

test("sample discussion is an editable inquiry and sends nothing by itself", async ({
  page,
}) => {
  let sends = 0;
  await page.route(contact, (route) => {
    sends++;
    return route.abort();
  });
  await page.goto("/assessment/sample/");
  await page.getByRole("link", { name: "Discuss this finding" }).click();
  await expect(page.locator("#inquiry textarea")).toHaveValue(
    /Shortlist example \(F1\)/,
  );
  await page.fill("#inquiry textarea", "My own question");
  await expect(page.locator("#inquiry textarea")).toHaveValue(
    "My own question",
  );
  expect(sends).toBe(0);
});

test("intake and sample fit at all supported widths", async ({ page }) => {
  for (const [name, path] of [
    ["assessment", "/assessment/"],
    ["sample", "/assessment/sample/"],
  ]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320, 375, 390, 768, 1024, 1280, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
      await page.screenshot({
        path: `reports/${name}-${mode}-${width}.png`,
        fullPage: true,
      });
    }
  }
  await page.goto("/assessment/");
  await checkAccessibility(page);
  await page.goto("/privacy/#assessments");
  await expect(page.locator("#assessments")).toBeInViewport();
});

if (mode === "closed") {
  test("closed intake offers a sample without collecting data", async ({
    page,
  }) => {
    await page.goto("/assessment/");
    await expect(page.locator("#request")).toContainText("Requests are closed");
    await expect(page.locator("form")).toHaveCount(0);
    await expect(
      page.locator('a[href="/assessment/sample/"]').first(),
    ).toBeVisible();
  });
} else {
  test("root URLs, nonempty tasks and authority are required before preview", async ({
    page,
  }) => {
    await page.goto("/assessment/");
    await describeTask(page);
    for (const bad of [
      "http://github.com/a/b",
      "https://github.com/a/b/tree/main",
      "https://github.com/../z",
      "https://github.com.evil.test/a/b",
      "https://token@github.com/a/b",
      `${url}?token=x`,
      `${url}#ref`,
    ]) {
      await page.fill("#repository", bad);
      await page.locator("#scope button").click();
      await expect(page.locator("#repository:invalid")).toHaveCount(1);
    }
    await page.fill("#repository", url);
    await page.fill("#task", "  ");
    await page.locator("#scope button").click();
    await expect(page.locator("#task:invalid")).toHaveCount(1);
    await page.fill("#task", task);
    await page.uncheck("#authorized");
    await page.locator("#scope button").click();
    await expect(page.locator("#confirmation")).toBeHidden();
    await expect(page.locator("#authorized")).toBeFocused();
  });
}

if (mode === "preview") {
  test("preview only makes a local, editable draft with no delivery channel", async ({
    page,
  }) => {
    const requests: string[] = [];
    page.on("request", (req) => {
      if (
        req.method() === "POST" ||
        !req.url().startsWith("http://127.0.0.1:4381/")
      )
        requests.push(req.url());
    });
    await start(page);
    await page.fill("#inquiry textarea", "My edited task");
    await page.click("#copy-draft");
    await expect(page.locator("body")).toHaveAttribute(
      "data-copied",
      /My edited task/,
    );
    await expect(
      page.locator("#inquiry [type=submit],#inquiry [name=email]"),
    ).toHaveCount(0);
    expect(requests).toEqual([]);
  });
}

if (mode === "open") {
  test("approved project request includes only the reviewed scope and edited message, retries once on request", async ({
    page,
  }) => {
    const sent: Record<string, string>[] = [];
    let release!: () => void;
    const wait = new Promise<void>((resolve) => {
      release = resolve;
    });
    await page.route(contact, async (route) => {
      sent.push(route.request().postDataJSON());
      if (sent.length === 1) {
        await wait;
        return route.fulfill({ status: 503, json: { accepted: false } });
      }
      return route.fulfill({ status: 202, json: { accepted: true } });
    });
    await page.setViewportSize({ width: 375, height: 800 });
    await start(page);
    await checkAccessibility(page);
    await page.fill(
      "#inquiry textarea",
      "Keep all three selections on failure.",
    );
    await page.click("#edit");
    await expect(page.locator("#task")).toHaveValue(
      "Keep all three selections on failure.",
    );
    await page.selectOption("#focus", "Technical reliability");
    await page.locator("#scope button").click();
    await page.fill("[name=name]", "Pilot Example");
    await page.fill("[name=email]", "pilot@example.org");
    await page.click("#copy-draft");
    const reviewed = await page.locator("body").getAttribute("data-copied");
    expect(reviewed).toContain(url);
    expect(reviewed).toContain("Beta · Technical reliability");
    expect(reviewed).toContain("Intended user · A researcher");
    expect(reviewed).toContain("read-only");
    expect(reviewed).toContain("Keep all three selections on failure.");
    expect(sent).toHaveLength(0);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: "reports/confirmation.png", fullPage: true });
    const send = page.locator("#inquiry button[type=submit]");
    await send.click();
    await expect(send).toBeDisabled();
    await expect(page.locator("#feedback")).toContainText("Sending");
    release();
    await expect(page.locator("#feedback")).toContainText("try again");
    await expect(page.locator("textarea[name=message]")).toHaveValue(
      "Keep all three selections on failure.",
    );
    await send.click();
    await expect(page.locator("#feedback")).toContainText(
      "Request accepted for delivery",
    );
    await expect(page.locator("#inquiry")).toBeHidden();
    expect(sent).toHaveLength(2);
    for (const data of sent) {
      expect(valid(data)).toBe(true);
      expect(data.type).toBe("project");
      expect(data.message).toBe(reviewed);
      expect(data.message).not.toContain("pilot@example.org");
    }
    expect(sent.map((d) => d.token)).toEqual(["verified", "retry"]);
  });
  test("verification failure provides email fallback and never posts", async ({
    page,
  }) => {
    await page.route("https://challenges.cloudflare.com/**", (route) =>
      route.abort(),
    );
    let posts = 0;
    await page.route(contact, (route) => {
      posts++;
      return route.abort();
    });
    await start(page);
    await expect(page.locator("#feedback")).toContainText(
      "Verification unavailable",
    );
    await expect(page.locator("#request a[href^=mailto]")).toBeVisible();
    await page.fill("[name=name]", "Pilot Example");
    await page.fill("[name=email]", "pilot@example.org");
    await page.click("#inquiry button[type=submit]");
    await expect(page.locator("#feedback")).toContainText(
      "Verification required",
    );
    expect(posts).toBe(0);
  });
}
