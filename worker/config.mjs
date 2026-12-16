import { readFileSync, writeFileSync } from "node:fs";
import { address } from "./src/schema.ts";
const dry = process.argv.includes("--dry");
const recipient = dry ? "sink@example.org" : process.env.CONTACT_RECIPIENT;
const key = process.env.TURNSTILE_SECRET_KEY;
if (
  !address(recipient) ||
  (!dry && (!key || key.length < 20 || /^\d+x0+/.test(key)))
)
  throw Error("Check Worker credentials");
const config = JSON.parse(readFileSync("wrangler.jsonc", "utf8"));
config.send_email = [
  {
    name: "EMAIL",
    destination_address: recipient,
    allowed_sender_addresses: [config.vars.CONTACT_FROM],
  },
];
const save = (file, contents) =>
  writeFileSync(file, JSON.stringify(contents), { mode: 0o600 });
save(".generated.json", config);
if (!dry)
  save(".generated-secrets.json", {
    CONTACT_RECIPIENT: recipient,
    TURNSTILE_SECRET_KEY: key,
  });
