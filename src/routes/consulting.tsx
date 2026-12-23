import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro, Shell } from "@/components/site/shell";
import { SITE } from "@/components/site/schema";

export const Route = createFileRoute("/consulting")({
  head: () => ({
    meta: [
      { title: "Consulting · Chuck Proudfit" },
      {
        name: "description",
        content:
          "SKILLSOURCE is Chuck Proudfit’s consultancy. Strong leaders, healthy cultures, winning workplace strategy. Founded 1995.",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE}/consulting` }],
  }),
  component: Consulting,
});

function Consulting() {
  return (
    <Shell>
      <PageIntro
        kicker="Consulting"
        title={
          <>
            SKILLSOURCE® is the <em className="text-accent">work.</em>
          </>
        }
        lede="Chuck founded the firm in 1995. The offer is strong corporate leadership, a healthy organizational culture, and a workplace strategy that can win."
      />
      <section className="wrap grid gap-6 pb-20 md:grid-cols-3">
        {[
          ["Leaders", "General management, learned at Procter & Gamble, Gallo, and LensCrafters, then practiced with owners who have to live with the decision."],
          ["Culture", "The firm’s own line: healthy organizational culture. Not a poster. The way people actually decide when no one is watching."],
          ["Strategy", "Winning workplace strategy. He will not invent a package price on this page. The first conversation names the work."],
        ].map(([title, text]) => (
          <article key={title} className="rounded-card border border-line p-7">
            <h2 className="font-serif text-3xl">{title}</h2>
            <p className="mt-3 text-muted">{text}</p>
          </article>
        ))}
      </section>
      <section className="border-t border-line">
        <div className="wrap grid gap-10 py-16 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="label-kicker">How he holds it</p>
            <p className="mt-4 text-lg">
              He has called the consultancy the back door. Clients are all over the map
              spiritually. The work earns the right to speak. At Work On Purpose is the front door,
              for Christians who already want Sunday faith on Monday and do not know how. Do not
              collapse the two. This page is the firm.
            </p>
            <p className="mt-4 text-muted">
              BBB Torch Award for business ethics. Case studies with client permission are not
              published yet. [ASK CHUCK]
            </p>
            <a href="https://skillsource.com/" className="mt-6 inline-block font-medium underline-offset-4 hover:underline">
              skillsource.com
            </a>
          </div>
          <div className="md:col-span-5">
            <Link
              to="/contact"
              className="block rounded-card bg-ink p-8 text-accent-ink"
            >
              <p className="label-kicker text-accent-ink/60">Start</p>
              <p className="mt-3 font-serif text-4xl">A conversation, not a brochure.</p>
              <p className="mt-6 text-sm">Book Chuck</p>
            </Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}
