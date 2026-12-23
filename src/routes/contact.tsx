import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageIntro, Shell } from "@/components/site/shell";
import { SITE } from "@/components/site/schema";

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

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <Shell>
      <PageIntro
        kicker="Book Chuck"
        title={
          <>
            Name and email are <em className="text-accent">enough.</em>
          </>
        }
        lede="This preview holds the note on your screen. It does not email anyone yet. [ASK CHUCK] which inbox should receive it."
      />
      <section className="wrap grid gap-12 pb-24 md:grid-cols-12">
        {sent ? (
          <div className="rounded-card border border-line bg-paper-2 p-8 md:col-span-7">
            <p className="font-serif text-4xl">Got it.</p>
            <p className="mt-3 text-muted">
              Nothing was sent. When Chuck names the inbox, this form will deliver there.
            </p>
          </div>
        ) : (
          <form
            className="grid gap-4 md:col-span-7"
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="First name" name="first" required />
              <Field label="Last name" name="last" required />
            </div>
            <Field label="Email" name="email" type="email" required />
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
                className="rounded-xl border border-line bg-paper px-3 py-3 text-base"
              />
            </label>
            <button
              type="submit"
              className="mt-2 w-fit rounded-full bg-accent px-6 py-3 font-medium text-accent-ink"
            >
              Send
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
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="grid gap-2 text-sm">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        className="rounded-xl border border-line bg-paper px-3 py-3 text-base"
      />
    </label>
  );
}
