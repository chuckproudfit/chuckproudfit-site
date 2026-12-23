import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { PageIntro, Shell } from "@/components/site/shell";
import { Schema, SITE } from "@/components/site/schema";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Book Chuck · Chuck Proudfit" },
      {
        name: "description",
        content: "Book Chuck Proudfit for speaking, consulting, or a media request.",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE}/contact` }],
  }),
  component: Contact,
});

const topics = ["Speaking", "Consulting", "Media", "Podcast", "Something else"];
const turnstileSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined;

type FormStatus = "idle" | "sending" | "sent" | "error";

function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const startedAt = useRef(Date.now());
  const turnstileToken = useRef("");
  const submitting = useRef(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current || status === "sending") return;

    submitting.current = true;
    setStatus("sending");
    setError(null);

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first: String(data.get("first") ?? ""),
          last: String(data.get("last") ?? ""),
          email: String(data.get("email") ?? ""),
          topic: String(data.get("topic") ?? ""),
          message: String(data.get("message") ?? ""),
          company_url: String(data.get("company_url") ?? ""),
          formStartedAt: startedAt.current,
          turnstileToken: turnstileToken.current,
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (!response.ok || !payload?.ok) {
        setStatus("error");
        setError(payload?.error || "We couldn't send your message. Please try again.");
        submitting.current = false;
        return;
      }

      setStatus("sent");
    } catch {
      setStatus("error");
      setError("We couldn't send your message. Please try again.");
      submitting.current = false;
    }
  }

  return (
    <Shell>
      <Schema />
      <PageIntro
        kicker="Book Chuck"
        title={
          <>
            Name and email are <em className="text-accent">enough.</em>
          </>
        }
        lede="Send a note about speaking, consulting, media, or the podcast. Chuck reads every message."
      />
      <section className="wrap grid gap-12 pb-24 md:grid-cols-12">
        {status === "sent" ? (
          <div className="rounded-card border border-line bg-paper-2 p-8 md:col-span-7">
            <p className="font-serif text-4xl">Got it.</p>
            <p className="mt-3 text-muted">Thanks. Your note is on its way, and Chuck will reply by email.</p>
          </div>
        ) : (
          <form className="relative grid gap-4 md:col-span-7" onSubmit={onSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="First name" name="first" autoComplete="given-name" required />
              <Field label="Last name" name="last" autoComplete="family-name" required />
            </div>
            <Field label="Email" name="email" type="email" autoComplete="email" required />
            <label className="grid gap-2 text-sm">
              What is this about?
              <select
                name="topic"
                className="rounded-xl border border-line bg-paper px-3 py-3 text-base"
                defaultValue="Speaking"
              >
                {topics.map((topic) => (
                  <option key={topic}>{topic}</option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-sm">
              Message
              <textarea
                name="message"
                rows={5}
                maxLength={5000}
                className="rounded-xl border border-line bg-paper px-3 py-3 text-base"
              />
            </label>
            <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
              <label>
                Company URL
                <input
                  type="text"
                  name="company_url"
                  tabIndex={-1}
                  autoComplete="off"
                  defaultValue=""
                />
              </label>
            </div>
            {turnstileSiteKey ? (
              <TurnstileWidget
                siteKey={turnstileSiteKey}
                onToken={(token) => {
                  turnstileToken.current = token;
                }}
              />
            ) : null}
            {error ? (
              <p className="text-sm text-accent" role="alert">
                {error}
              </p>
            ) : null}
            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-2 w-fit rounded-full bg-accent px-6 py-3 font-medium text-accent-ink disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Send"}
            </button>
          </form>
        )}
        <aside className="text-sm text-muted md:col-span-5">
          <p className="label-kicker">Also public</p>
          <p className="mt-3">
            <a className="text-ink underline" href="https://skillsource.com/">
              skillsource.com
            </a>
          </p>
          <p className="mt-2">
            <a className="text-ink underline" href="https://atworkonpurpose.org/">
              atworkonpurpose.org
            </a>
          </p>
          <p className="mt-6">
            Social profiles are not linked until Chuck confirms the URLs. [ASK CHUCK]
          </p>
        </aside>
      </section>
    </Shell>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <label className="grid gap-2 text-sm">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        maxLength={type === "email" ? 254 : 80}
        className="rounded-xl border border-line bg-paper px-3 py-3 text-base"
      />
    </label>
  );
}

function TurnstileWidget({
  siteKey,
  onToken,
}: {
  siteKey: string;
  onToken: (token: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const onTokenRef = useRef(onToken);
  onTokenRef.current = onToken;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let widgetId: string | undefined;
    let cancelled = false;

    function renderWidget() {
      const turnstile = window.turnstile;
      if (!turnstile || !container || cancelled) return;
      widgetId = turnstile.render(container, {
        sitekey: siteKey,
        callback: (token: string) => onTokenRef.current(token),
        "expired-callback": () => onTokenRef.current(""),
        "error-callback": () => onTokenRef.current(""),
      });
    }

    const existing = document.querySelector<HTMLScriptElement>("script[data-turnstile]");
    if (window.turnstile) {
      renderWidget();
    } else if (existing) {
      existing.addEventListener("load", renderWidget);
    } else {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.dataset.turnstile = "true";
      script.addEventListener("load", renderWidget);
      document.head.appendChild(script);
    }

    return () => {
      cancelled = true;
      if (widgetId && window.turnstile) window.turnstile.remove(widgetId);
    };
  }, [siteKey]);

  return <div ref={containerRef} />;
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        },
      ) => string;
      remove: (widgetId: string) => void;
    };
  }
}
