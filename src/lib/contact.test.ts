import { afterEach, beforeEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  consumeRateLimit,
  escapeHtml,
  formatContactEmail,
  handleContactSubmission,
  isHoneypotTriggered,
  isTooFast,
  resetContactRateLimit,
  validateContact,
} from "./contact.ts";

const originalEnv = { ...process.env };

function restoreEnv() {
  for (const key of Object.keys(process.env)) {
    if (!(key in originalEnv)) delete process.env[key];
  }
  Object.assign(process.env, originalEnv);
}

function jsonRequest(body: unknown, ip = "203.0.113.10"): Request {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-forwarded-for": ip,
    },
    body: JSON.stringify(body),
  });
}

const validBody = {
  first: "Ada",
  last: "Lovelace",
  email: "ada@example.com",
  topic: "Speaking",
  message: "I would like to invite Chuck to speak.",
  company_url: "",
  formStartedAt: Date.now() - 4000,
};

describe("contact validation", () => {
  it("accepts a complete valid submission", () => {
    const result = validateContact(validBody);
    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.value.email, "ada@example.com");
      assert.equal(result.value.topic, "Speaking");
    }
  });

  it("rejects an invalid email", () => {
    const result = validateContact({ ...validBody, email: "not-an-email" });
    assert.equal(result.ok, false);
  });

  it("rejects excessive URLs", () => {
    const result = validateContact({
      ...validBody,
      message: "See https://a.example https://b.example https://c.example https://d.example",
    });
    assert.equal(result.ok, false);
  });

  it("escapes HTML in email bodies", () => {
    assert.equal(escapeHtml(`<script>alert("x")</script>`), "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;");
    const formatted = formatContactEmail(
      {
        first: "Ada",
        last: "<b>Lovelace</b>",
        email: "ada@example.com",
        topic: "Media",
        message: "Hello <img src=x onerror=alert(1)>",
      },
      new Date("2026-12-23T21:00:00.000Z"),
    );
    assert.match(formatted.html, /Ada &lt;b&gt;Lovelace&lt;\/b&gt;/);
    assert.doesNotMatch(formatted.html, /<img /);
    assert.match(formatted.text, /Inquiry type: Media/);
    assert.match(formatted.text, /ada@example.com/);
  });
});

describe("contact anti-spam helpers", () => {
  it("treats a filled honeypot as a bot", () => {
    assert.equal(isHoneypotTriggered({ company_url: "https://spam.example" }), true);
    assert.equal(isHoneypotTriggered({ company_url: "" }), false);
  });

  it("flags submissions completed in under 2.5 seconds", () => {
    const now = 1_000_000;
    assert.equal(isTooFast(now - 1000, now), true);
    assert.equal(isTooFast(now - 2500, now), false);
    assert.equal(isTooFast("nope", now), true);
  });

  it("allows five submissions per window and then blocks", () => {
    resetContactRateLimit();
    const now = Date.now();
    for (let i = 0; i < 5; i += 1) {
      assert.equal(consumeRateLimit("198.51.100.8", now), true);
    }
    assert.equal(consumeRateLimit("198.51.100.8", now), false);
    assert.equal(consumeRateLimit("198.51.100.9", now), true);
  });
});

describe("contact handler", () => {
  beforeEach(() => {
    resetContactRateLimit();
    process.env.RESEND_API_KEY = "re_test_key";
    delete process.env.TURNSTILE_SECRET_KEY;
    delete process.env.VITE_TURNSTILE_SITE_KEY;
    delete process.env.CONTACT_FROM_EMAIL;
    delete process.env.CONTACT_TO_EMAIL;
  });

  afterEach(() => {
    restoreEnv();
    resetContactRateLimit();
  });

  it("silently succeeds for honeypot submissions without calling Resend", async () => {
    let called = 0;
    const fetchImpl: typeof fetch = async () => {
      called += 1;
      return new Response("{}", { status: 200 });
    };
    const result = await handleContactSubmission(
      jsonRequest({ ...validBody, company_url: "https://bot.example" }),
      { fetchImpl, now: () => Date.now() },
    );
    assert.equal(result.status, 200);
    assert.deepEqual(result.body, { ok: true });
    assert.equal(called, 0);
  });

  it("silently drops submissions that are too fast", async () => {
    let called = 0;
    const fetchImpl: typeof fetch = async () => {
      called += 1;
      return new Response("{}", { status: 200 });
    };
    const now = Date.now();
    const result = await handleContactSubmission(
      jsonRequest({ ...validBody, formStartedAt: now - 500 }),
      { fetchImpl, now: () => now },
    );
    assert.equal(result.status, 200);
    assert.deepEqual(result.body, { ok: true });
    assert.equal(called, 0);
  });

  it("returns 400 for invalid input", async () => {
    const result = await handleContactSubmission(jsonRequest({ ...validBody, email: "bad" }));
    assert.equal(result.status, 400);
    assert.equal(result.body.ok, false);
  });

  it("returns 429 after the per-IP limit", async () => {
    const fetchImpl: typeof fetch = async () => new Response(JSON.stringify({ id: "email_1" }), { status: 200 });
    for (let i = 0; i < 5; i += 1) {
      const result = await handleContactSubmission(jsonRequest(validBody, "192.0.2.44"), { fetchImpl });
      assert.equal(result.status, 200);
    }
    const blocked = await handleContactSubmission(jsonRequest(validBody, "192.0.2.44"), { fetchImpl });
    assert.equal(blocked.status, 429);
    assert.equal(blocked.body.ok, false);
  });

  it("sends through Resend with reply_to and default addresses", async () => {
    let captured: { url: string; init?: RequestInit } | undefined;
    const fetchImpl: typeof fetch = async (input, init) => {
      captured = { url: String(input), init };
      return new Response(JSON.stringify({ id: "email_123" }), { status: 200 });
    };

    const result = await handleContactSubmission(jsonRequest(validBody), { fetchImpl });
    assert.equal(result.status, 200);
    assert.deepEqual(result.body, { ok: true });
    assert.equal(captured?.url, "https://api.resend.com/emails");
    const payload = JSON.parse(String(captured?.init?.body));
    assert.equal(payload.from, "Chuck Proudfit Website <contact@chuckproudfit.com>");
    assert.deepEqual(payload.to, ["chuck@skillsource.com"]);
    assert.equal(payload.reply_to, "ada@example.com");
    assert.match(payload.subject, /Speaking/);
    assert.match(payload.text, /Ada Lovelace/);
    assert.match(payload.html, /ada@example.com/);
  });

  it("requires Turnstile when the secret is configured", async () => {
    process.env.TURNSTILE_SECRET_KEY = "turnstile_secret";
    const result = await handleContactSubmission(jsonRequest(validBody));
    assert.equal(result.status, 400);
    assert.equal(result.body.ok, false);
  });

  it("verifies a Turnstile token before sending", async () => {
    process.env.TURNSTILE_SECRET_KEY = "turnstile_secret";
    const calls: string[] = [];
    const fetchImpl: typeof fetch = async (input) => {
      const url = String(input);
      calls.push(url);
      if (url.includes("siteverify")) {
        return new Response(JSON.stringify({ success: true }), { status: 200 });
      }
      return new Response(JSON.stringify({ id: "email_123" }), { status: 200 });
    };

    const result = await handleContactSubmission(
      jsonRequest({ ...validBody, turnstileToken: "token_abc" }),
      { fetchImpl },
    );
    assert.equal(result.status, 200);
    assert.deepEqual(calls, [
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      "https://api.resend.com/emails",
    ]);
  });
});
