import { address } from "../worker/src/schema";
function required<T extends HTMLElement>(selector: string) {
  const element = document.querySelector<T>(selector);
  if (!element) throw Error("Missing form element");
  return element;
}
const inquiry = document.querySelector<HTMLFormElement>("#inquiry");
if (inquiry) {
  if (inquiry.dataset.preview)
    inquiry.onsubmit = (event) => event.preventDefault();
  else setupContact(inquiry);
}
interface Widget {
  render: (el: string, options: Record<string, unknown>) => string;
  reset: (id: string) => void;
}
declare global {
  interface Window {
    turnstile: Widget;
  }
}

function setupContact(form: HTMLFormElement) {
  const submit = required<HTMLButtonElement>("#inquiry button[type=submit]");
  const submitLabel = required("#inquiry button[type=submit] span");
  const again = required("#again");
  const summary = form.querySelector<HTMLElement>("[data-summary]");
  const status = required("#feedback");
  const msg = required<HTMLTextAreaElement>("#inquiry textarea");
  const initial = msg.placeholder;
  const { key, endpoint } = form.dataset;
  let busy = false;
  let token = "";
  let widget: string;
  const failed = () => {
    token = "";
    status.textContent =
      "Verification unavailable. Reload to retry or email us directly.";
  };
  if (key && endpoint) {
    const script = document.createElement("script");
    script.src =
      "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.onerror = failed;
    script.onload = () => {
      widget = window.turnstile.render("#challenge", {
        sitekey: key,
        action: "contact",
        theme: "dark",
        size: "flexible",
        "response-field": false,
        callback: (value: string) => {
          token = value;
          if (status.textContent?.startsWith("Verification"))
            status.textContent = "";
        },
        "expired-callback": () => {
          token = "";
        },
        "error-callback": failed,
      });
    };
    form.addEventListener("focusin", () => document.head.append(script), {
      once: true,
    });
    submit.disabled = false;
  } else failed();
  if (!summary) {
    // Only a fixed sample can suggest text. Never import arbitrary URL content.
    if (location.hash === "#shortlist-discussion" && !msg.value) {
      msg.value =
        "I'd like to discuss the Shortlist example (F1) and how to check save failures in my product.";
    }
    form.onchange = () => {
      const type = new FormData(form).get("type");
      const investor = type === "investor";
      required("#org").textContent = investor ? "Firm or fund" : "Company";
      msg.placeholder = investor
        ? "Tell us a little about you and what you would like to discuss."
        : type === "project"
          ? initial
          : "What can we help with?";
      if (!busy)
        submitLabel.textContent = investor
          ? "Send investor inquiry"
          : "Send message";
    };
    again.onclick = () => {
      form.hidden = false;
      again.hidden = true;
      msg.value = "";
      status.textContent = "";
      msg.focus();
    };
  }
  form.onsubmit = async (event) => {
    event.preventDefault();
    if (busy || form.hidden || !endpoint) return;
    const data = Object.fromEntries(new FormData(form)) as Record<
      string,
      string
    >;
    for (const [field, error] of Object.entries({
      name: "Add your name.",
      email: "Add an email we can reply to.",
      message: "Tell us a little about it.",
    })) {
      const input = form.elements.namedItem(field) as HTMLInputElement;
      const invalid =
        !data[field].trim() || (field === "email" && !address(data.email));
      input.setAttribute("aria-invalid", String(invalid));
      if (invalid) {
        status.textContent = error;
        input.focus();
        return;
      }
    }
    if (!token) {
      status.textContent =
        "Verification required. Wait a moment and retry, or email us directly.";
      return;
    }
    if (summary) {
      if (!summary.textContent || !form.checkValidity()) {
        form.reportValidity();
        return;
      }
      data.message = summary.textContent + data.message;
    }
    busy = true;
    form.inert = true;
    submit.disabled = true;
    const label = submitLabel.textContent;
    status.textContent = submitLabel.textContent = "Sending…";
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, token }),
        signal: AbortSignal.timeout(20000),
      });
      if (response.status !== 202 || (await response.json()).accepted !== true)
        throw Error();
      form.hidden = true;
      status.textContent = summary
        ? "Request accepted for delivery. We’ll reply by email to confirm the scope and timing before reviewing the code. No assessment has been completed yet."
        : "Thanks, " +
          data.name.trim().split(/\s/)[0] +
          ". Your message is in. We read every inquiry ourselves and will reply to " +
          data.email +
          ".";
      again.hidden = false;
      status.focus();
    } catch {
      status.textContent =
        "We couldn’t confirm delivery. Please try again in a minute or email us directly.";
    } finally {
      busy = false;
      form.inert = false;
      submit.disabled = false;
      submitLabel.textContent = label;
      token = "";
      if (widget) window.turnstile.reset(widget);
    }
  };
}
