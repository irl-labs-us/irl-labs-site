import { valid, address, inquiryTypes } from "./schema";
interface Env {
  TURNSTILE_SECRET_KEY: string;
  CONTACT_RECIPIENT: string;
  CONTACT_FROM: string;
  ALLOWED_ORIGINS: string;
  LIMIT: RateLimit;
  EMAIL: SendEmail;
}
const max = 24576;
async function read(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const bytes = new Uint8Array(max);
  let used = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (used + value.length > max) {
      await reader.cancel();
      throw new RangeError();
    }
    bytes.set(value, used);
    used += value.length;
  }
  return JSON.parse(
    new TextDecoder("utf-8", { fatal: true, ignoreBOM: false }).decode(
      bytes.subarray(0, used),
    ),
  );
}
export default {
  async fetch(request: Request, env: Env) {
    const origin = request.headers.get("Origin") || "";
    const headers = new Headers({
      Vary: "Origin",
      "Cache-Control": "no-store",
    });
    const reply = (status: number) =>
      Response.json(status === 202 ? { accepted: true } : { accepted: false }, {
        status,
        headers,
      });
    if (new URL(request.url).pathname !== "/contact") return reply(404);
    if (!origin || !env.ALLOWED_ORIGINS?.split(",").includes(origin))
      return reply(403);
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    headers.set("Access-Control-Allow-Headers", "Content-Type");
    if (request.method === "OPTIONS")
      return new Response(null, { status: 204, headers });
    if (request.method !== "POST") {
      headers.set("Allow", "POST, OPTIONS");
      return reply(405);
    }
    if (
      !env.TURNSTILE_SECRET_KEY ||
      /^\d+x0+/.test(env.TURNSTILE_SECRET_KEY) ||
      !address(env.CONTACT_RECIPIENT) ||
      env.CONTACT_FROM !== "hello@irllabs.studio" ||
      !env.EMAIL ||
      !env.LIMIT
    )
      return reply(503);
    if (
      request.headers.get("content-type")?.split(";")[0] !== "application/json"
    )
      return reply(415);
    if (Number(request.headers.get("content-length")) > max) return reply(413);
    try {
      const ip = request.headers.get("CF-Connecting-IP") || "unknown";
      if (!(await env.LIMIT.limit({ key: ip })).success) return reply(429);
      let data: unknown;
      try {
        data = await read(request);
      } catch (error) {
        return reply(error instanceof RangeError ? 413 : 400);
      }
      if (!valid(data)) return reply(400);
      const response = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          body: new URLSearchParams({
            secret: env.TURNSTILE_SECRET_KEY,
            response: data.token,
            remoteip: ip,
          }),
          signal: AbortSignal.timeout(8000),
        },
      );
      if (!response.ok) return reply(503);
      const result = await response.json<{
        success: boolean;
        action: string;
        hostname: string;
      }>();
      if (
        result.success !== true ||
        result.action !== "contact" ||
        result.hostname !== new URL(origin).hostname
      )
        return reply(403);
      const category = inquiryTypes.find((t) => t.id === data.type);
      if (!category) return reply(400);
      const sent = await env.EMAIL.send({
        to: env.CONTACT_RECIPIENT,
        from: env.CONTACT_FROM,
        replyTo: data.email,
        subject: `IRL Labs | ${category.label}`,
        text: [
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          `Organization: ${data.org}`,
          "",
          data.message,
        ].join("\n"),
      });
      return reply(sent.messageId ? 202 : 502);
    } catch {
      return reply(502);
    }
  },
} satisfies ExportedHandler<Env>;
