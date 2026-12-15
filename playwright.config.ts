import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  workers: 2,
  use: { baseURL: "http://127.0.0.1:4381", reducedMotion: "reduce" },
  webServer: { command: "node tests/server.mjs", url: "http://127.0.0.1:4381" },
});
