// Run from the website root with Chromium installed. No external assets.
import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { readFileSync } from "node:fs";
const local = (file) => pathToFileURL(resolve(file)).href;
const cards = [
  [
    "studio",
    "Brooklyn, NY",
    "<em>Complex problems.</em><strong>Thoughtful<br>technology<b>.</b></strong>",
  ],
  ["assessment", "Launch readiness pilot", "What should I <em>fix first?</em>"],
  ["framework", "Open source", "Agentic Organization <em>Framework</em>"],
  [
    "sample",
    "Sample report · Shortlist",
    "A failed save <em>looks successful</em>",
  ],
];
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
  });
  await page.goto(local("public/robots.txt"));
  for (const [id, label, title] of cards) {
    await page.setContent(`<!doctype html><style>
      @font-face{font-family:Archivo;font-weight:100 900;font-stretch:62% 125%;src:url("${local("node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2")}")}
      @font-face{font-family:Newsreader;font-weight:410;font-style:italic;src:url("${local("src/assets/Newsreader-Italic.woff2")}")}
      body{margin:0 68px;background:#e1e9dc;color:#161713;font-family:Archivo}
      header{height:127px;border-bottom:2px solid;display:flex;align-items:center;gap:15px;font-stretch:109%;font-size:44px;font-weight:870;letter-spacing:-.065em}
      svg{width:61px}
      small{margin-left:auto;font:23px Menlo,monospace;letter-spacing:.065em;text-transform:uppercase;display:flex;align-items:center;gap:15px}
      small:before{content:"";background:#ef5f38;width:15px;height:15px}
      main{height:495px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start}
      h1{margin:0;white-space:nowrap;font-weight:760;font-stretch:87%;font-size:165px;line-height:1;letter-spacing:-.055em}
      em{display:block;font:italic 410 1.1em/1 Newsreader;letter-spacing:-.025em;margin-top:.05em}
      .framework h1{font-size:118px}
      .framework em{font-size:1.32em}
      .sample{background:#f7f4ec}
      .sample h1{font-size:138px}
      .studio small:before{border-radius:50%}
      .studio h1{font-size:90px}
      .studio em{font-size:1em;margin:0 0 .12em}
      strong{display:block;font-size:130px;text-transform:uppercase;font-weight:845;font-stretch:75%;letter-spacing:-.024em;line-height:.88}
      b{color:#ef5f38}
    </style><body class="${id}"><header>${readFileSync("public/icon.svg", "utf8")} IRL LABS<small>${label}</small></header><main><h1>${title}</h1></main></body>`);
    await page.evaluate(() => document.fonts.ready);
    if (
      !(await page.evaluate(
        () =>
          Array.from(document.fonts).every((f) => f.status === "loaded") &&
          document.querySelector("h1").offsetWidth <= 1064,
      ))
    )
      throw Error(id);
    await page.screenshot({ path: `public/social-${id}-v1.png` });
  }
} finally {
  await browser.close();
}
