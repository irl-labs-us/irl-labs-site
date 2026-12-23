const productionContact =
  import.meta.env.PUBLIC_CONTACT_ENDPOINT === "https://api.irllabs.studio/contact" &&
  /^0x[\w-]{15,}$/.test(import.meta.env.PUBLIC_TURNSTILE_SITE_KEY ?? "");
export const mode = process.env.ASSESSMENT_PILOT ?? (productionContact ? "open" : "closed");
if (
  !["closed", "preview", "open"].includes(mode) ||
  (process.env.RELEASE === "1" && mode === "preview")
) {
  throw Error("Invalid assessment pilot mode for this build");
}
