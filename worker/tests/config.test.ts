import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

test("generator rejects malformed recipients before reading config or writing files", (t) => {
  const cwd = mkdtempSync(join(tmpdir(), "studio-test-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const script = fileURLToPath(new URL("../config.mjs", import.meta.url));
  for (const recipient of [
    "first..last@example.org",
    "bad@-example.org",
    "name@example.org\r\n",
  ]) {
    const result = spawnSync(process.execPath, [script], {
      cwd,
      env: {
        CONTACT_RECIPIENT: recipient,
        TURNSTILE_SECRET_KEY: "only-for-local-test-fixtures",
      },
      encoding: "utf8",
    });
    assert.deepEqual(readdirSync(cwd), []);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Error: Check Worker credentials/);
  }
});
