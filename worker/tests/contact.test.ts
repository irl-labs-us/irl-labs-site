import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index";
import { address, valid } from "../src/schema";
const origin = "https://irllabs.studio";
const data = {
  name: "Test",
  org: "",
  type: "project",
  message: "Hello",
  email: "visitor@example.org",
  website: "",
  token: "test",
};
const verified = {
  success: true,
  action: "contact",
  hostname: "irllabs.studio",
};
let mail: EmailMessageBuilder | undefined;
const env = {
  CONTACT_FROM: "hello@irllabs.studio",
  CONTACT_RECIPIENT: "sink@example.org",
  ALLOWED_ORIGINS: origin,
  TURNSTILE_SECRET_KEY: "unit-only",
  LIMIT: { limit: async () => ({ success: true }) },
  EMAIL: {
    send: async (m: EmailMessageBuilder) => {
      mail = m;
      return { messageId: "test" };
    },
  },
};
function send(body = data, source = origin, method = "POST", config = env) {
  return worker.fetch(
    new Request("https://api.irllabs.studio/contact", {
      method,
      headers: { origin: source, "Content-Type": "application/json" },
      body: method === "POST" ? JSON.stringify(body) : undefined,
    }),
    config as Parameters<typeof worker.fetch>[1],
  );
}
test("schema rejects header injection, invalid fields and relay attempts", () => {
  for (const patch of [
    { email: "bad" },
    { email: "first..last@example.org" },
    { email: ".first@example.org" },
    { email: "first.@example.org" },
    { email: "first@-example.org" },
    { email: `${"a".repeat(243)}@example.org` },
    { email: "a@b.org\r\nBcc:test@example.com" },
    { name: " " },
    { org: "x".repeat(151) },
    { type: "other2" },
    { website: "bot" },
    { message: "x".repeat(4001) },
    { to: "other@example.org" },
    { token: "" },
  ])
    assert.equal(valid({ ...data, ...patch }), false);
});
test("preflight, origins, methods, body cap and configuration", async () => {
  assert.equal(
    (await send(data, origin, "OPTIONS")).headers.get(
      "access-control-allow-origin",
    ),
    origin,
  );
  assert.equal((await send(data, `${origin}.evil`)).status, 403);
  assert.equal((await send(data, origin, "GET")).status, 405);
  assert.equal(
    (await send({ ...data, message: "x".repeat(25000) })).status,
    413,
  );
  assert.equal(
    (await send(data, origin, "POST", { ...env, TURNSTILE_SECRET_KEY: "" }))
      .status,
    503,
  );
  assert.equal(
    (
      await send(data, origin, "POST", {
        ...env,
        LIMIT: { limit: async () => ({ success: false }) },
      })
    ).status,
    429,
  );
});
test("reject invalid or expired challenge, wrong action and hostname", async (t) => {
  for (const patch of [
    { success: false },
    { success: false, "error-codes": ["timeout-or-duplicate"] },
    { action: "x" },
    { hostname: "evil.org" },
  ]) {
    t.mock.method(globalThis, "fetch", async () =>
      Response.json({ ...verified, ...patch }),
    );
    assert.equal((await send()).status, 403);
    t.mock.restoreAll();
  }
  assert.equal(mail, undefined);
});
test("delivery must succeed and recipient stays fixed", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Response.json(verified));
  assert.equal(
    (
      await send(data, origin, "POST", {
        ...env,
        EMAIL: {
          send: async () => {
            throw Error();
          },
        },
      })
    ).status,
    502,
  );
  assert.equal((await send()).status, 202);
  assert.equal(mail?.to, env.CONTACT_RECIPIENT);
  assert.equal(mail?.from, env.CONTACT_FROM);
  assert.equal(mail?.replyTo, data.email);
});

test("visitor and recipient accept email punctuation", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Response.json(verified));
  for (const email of [
    "jane!doe@example.org",
    "first.last&tag@example.org",
    "a+b@example.org",
  ]) {
    assert.ok(address(email));
    assert.ok(valid({ ...data, email }));
    const result = await send({ ...data, email }, origin, "POST", {
      ...env,
      CONTACT_RECIPIENT: email,
    });
    assert.equal(result.status, 202);
    assert.equal(mail?.to, email);
    assert.equal(mail?.replyTo, email);
  }
});
