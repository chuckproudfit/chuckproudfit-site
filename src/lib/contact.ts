import { env } from "./env.server.ts";

export const CONTACT_TOPICS = [
  "Speaking",
  "Consulting",
  "Media",
  "Podcast",
  "Something else",
] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export const DEFAULT_CONTACT_FROM_EMAIL = "Chuck Proudfit Website <contact@chuckproudfit.com>";
export const DEFAULT_CONTACT_TO_EMAIL = "chuck@skillsource.com";

export const MIN_SUBMIT_MS = 2500;
export const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1000;
export const RATE_LIMIT_MAX = 5;
export const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;

const MAX_NAME = 80;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 5000;
const MAX_HONEYPOT = 200;
const MAX_TURNSTILE_TOKEN = 2048;
const MAX_URLS = 3;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_PATTERN = /https?:\/\/|www\./gi;

export type ContactPayload = {
  first?: unknown;
  last?: unknown;
  email?: unknown;
  topic?: unknown;
  message?: unknown;
  company_url?: unknown;
  formStartedAt?: unknown;
  turnstileToken?: unknown;
};

export type ValidContact = {
  first: string;
  last: string;
  email: string;
  topic: ContactTopic;
  message: string;
};

export type ContactSuccess = { ok: true };
export type ContactFailure = { ok: false; error: string };

export type ContactResult = {
  status: number;
  body: ContactSuccess | ContactFailure;
};

type RateBucket = { count: number; resetAt: number };

const rateBuckets = new Map<string, RateBucket>();

export function resetContactRateLimit(): void {
  rateBuckets.clear();
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return (
    request.headers.get("cf-connecting-ip")?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "unknown"
  );
}

export function consumeRateLimit(ip: string, now = Date.now()): boolean {
  pruneRateBuckets(now);
  const current = rateBuckets.get(ip);
  if (!current || current.resetAt <= now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (current.count >= RATE_LIMIT_MAX) return false;
  current.count += 1;
  return true;
}

function pruneRateBuckets(now: number): void {
  for (const [ip, bucket] of rateBuckets) {
    if (bucket.resetAt <= now) rateBuckets.delete(ip);
  }
}

function asTrimmedString(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.replaceAll("\0", "").trim();
  if (trimmed.length > max) return null;
  return trimmed;
}

function countUrls(value: string): number {
  return value.match(URL_PATTERN)?.length ?? 0;
}

function looksLikeSpam(fields: string[]): boolean {
  const combined = fields.join("\n");
  if (countUrls(combined) > MAX_URLS) return true;
  if (/(.)\1{24,}/.test(combined)) return true;
  return false;
}

export function isHoneypotTriggered(payload: ContactPayload): boolean {
  if (typeof payload.company_url !== "string") return false;
  return payload.company_url.trim().length > 0;
}

export function isTooFast(formStartedAt: unknown, now = Date.now()): boolean {
  const started = typeof formStartedAt === "number" ? formStartedAt : Number(formStartedAt);
  if (!Number.isFinite(started)) return true;
  const elapsed = now - started;
  if (elapsed < MIN_SUBMIT_MS) return true;
  if (elapsed > MAX_FORM_AGE_MS) return true;
  if (started > now + 5000) return true;
  return false;
}

export function validateContact(payload: ContactPayload):
  | { ok: true; value: ValidContact }
  | { ok: false; error: string } {
  const first = asTrimmedString(payload.first, MAX_NAME);
  const last = asTrimmedString(payload.last, MAX_NAME);
  const email = asTrimmedString(payload.email, MAX_EMAIL)?.toLowerCase() ?? null;
  const topic = asTrimmedString(payload.topic, 40);
  const messageRaw =
    payload.message === undefined || payload.message === null
      ? ""
      : asTrimmedString(payload.message, MAX_MESSAGE);

  if (!first) return { ok: false, error: "Please enter your first name." };
  if (!last) return { ok: false, error: "Please enter your last name." };
  if (!email || !EMAIL_PATTERN.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (!topic || !CONTACT_TOPICS.includes(topic as ContactTopic)) {
    return { ok: false, error: "Please choose what this is about." };
  }
  if (messageRaw === null) {
    return { ok: false, error: "Please shorten your message and try again." };
  }
  if (looksLikeSpam([first, last, email, messageRaw])) {
    return { ok: false, error: "Please revise your message and try again." };
  }

  return {
    ok: true,
    value: {
      first,
      last,
      email,
      topic: topic as ContactTopic,
      message: messageRaw,
    },
  };
}

export function formatContactEmail(contact: ValidContact, submittedAt: Date): {
  subject: string;
  text: string;
  html: string;
} {
  const name = `${contact.first} ${contact.last}`;
  const timestamp = submittedAt.toISOString();
  const message = contact.message || "(No message provided)";
  const subject = `Website inquiry: ${contact.topic} — ${name}`;

  const text = [
    "New message from the Chuck Proudfit website contact form.",
    "",
    `Name: ${name}`,
    `Email: ${contact.email}`,
    `Inquiry type: ${contact.topic}`,
    `Submitted: ${timestamp}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const html = `<!DOCTYPE html>
<html>
  <body style="font-family: Georgia, serif; color: #1a1814; line-height: 1.5;">
    <p>New message from the Chuck Proudfit website contact form.</p>
    <table cellpadding="6" cellspacing="0" style="border-collapse: collapse;">
      <tr><td><strong>Name</strong></td><td>${escapeHtml(name)}</td></tr>
      <tr><td><strong>Email</strong></td><td>${escapeHtml(contact.email)}</td></tr>
      <tr><td><strong>Inquiry type</strong></td><td>${escapeHtml(contact.topic)}</td></tr>
      <tr><td><strong>Submitted</strong></td><td>${escapeHtml(timestamp)}</td></tr>
    </table>
    <p><strong>Message</strong></p>
    <p>${escapeHtml(message).replaceAll("\n", "<br />")}</p>
  </body>
</html>`;

  return { subject, text, html };
}

function jsonResult(status: number, body: ContactSuccess | ContactFailure): ContactResult {
  return { status, body };
}

function silentSuccess(): ContactResult {
  return jsonResult(200, { ok: true });
}

async function verifyTurnstile(token: string, ip: string, fetchImpl: typeof fetch): Promise<boolean> {
  const secret = env("TURNSTILE_SECRET_KEY");
  if (!secret) return false;
  const body = new URLSearchParams({
    secret,
    response: token,
  });
  if (ip && ip !== "unknown") body.set("remoteip", ip);

  const response = await fetchImpl("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!response.ok) return false;
  const data = (await response.json()) as { success?: boolean };
  return data.success === true;
}

async function sendResendEmail(
  contact: ValidContact,
  submittedAt: Date,
  fetchImpl: typeof fetch,
): Promise<{ ok: true } | { ok: false; status: number; error: string }> {
  const apiKey = env("RESEND_API_KEY");
  if (!apiKey) {
    return {
      ok: false,
      status: 503,
      error: "The contact form is not available yet. Please try again later.",
    };
  }

  const from = env("CONTACT_FROM_EMAIL") || DEFAULT_CONTACT_FROM_EMAIL;
  const to = env("CONTACT_TO_EMAIL") || DEFAULT_CONTACT_TO_EMAIL;
  const formatted = formatContactEmail(contact, submittedAt);

  const response = await fetchImpl("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: contact.email,
      subject: formatted.subject,
      text: formatted.text,
      html: formatted.html,
    }),
  });

  if (!response.ok) {
    return {
      ok: false,
      status: 502,
      error: "We couldn't send your message. Please try again in a few minutes.",
    };
  }

  return { ok: true };
}

export async function handleContactSubmission(
  request: Request,
  options: { fetchImpl?: typeof fetch; now?: () => number } = {},
): Promise<ContactResult> {
  const fetchImpl = options.fetchImpl ?? fetch;
  const now = options.now ?? Date.now;
  const ip = clientIp(request);

  if (!consumeRateLimit(ip, now())) {
    return jsonResult(429, {
      ok: false,
      error: "Too many messages from this connection. Please wait a few minutes and try again.",
    });
  }

  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return jsonResult(400, { ok: false, error: "Please check the form and try again." });
  }

  if (!payload || typeof payload !== "object") {
    return jsonResult(400, { ok: false, error: "Please check the form and try again." });
  }

  const honeypot = asTrimmedString(payload.company_url ?? "", MAX_HONEYPOT);
  if (honeypot === null || isHoneypotTriggered(payload) || isTooFast(payload.formStartedAt, now())) {
    return silentSuccess();
  }

  const turnstileSecret = env("TURNSTILE_SECRET_KEY");
  const turnstileSiteKey = env("VITE_TURNSTILE_SITE_KEY");
  if (turnstileSecret || turnstileSiteKey) {
    const token = asTrimmedString(payload.turnstileToken ?? "", MAX_TURNSTILE_TOKEN);
    if (!turnstileSecret || !token) {
      return jsonResult(400, {
        ok: false,
        error: "Please complete the spam check and try again.",
      });
    }
    const passed = await verifyTurnstile(token, ip, fetchImpl);
    if (!passed) {
      return jsonResult(400, {
        ok: false,
        error: "Please complete the spam check and try again.",
      });
    }
  }

  const validated = validateContact(payload);
  if (!validated.ok) {
    return jsonResult(400, { ok: false, error: validated.error });
  }

  const sent = await sendResendEmail(validated.value, new Date(now()), fetchImpl);
  if (!sent.ok) {
    return jsonResult(sent.status, { ok: false, error: sent.error });
  }

  return jsonResult(200, { ok: true });
}
