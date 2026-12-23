import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro, Shell } from "@/components/site/shell";
import { SITE } from "@/components/site/schema";

export const Route = createFileRoute("/podcast")({
  head: () => ({
    meta: [
      { title: "Podcast · Chuck Proudfit" },
      {
        name: "description",
        content:
          "Vocation Transformation with Chuck Proudfit. Ordinary working Christians. Extraordinary contribution. 99 episodes, 2024–2026.",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE}/podcast` }],
  }),
  component: Podcast,
});

function Podcast() {
  return (
    <Shell>
      <PageIntro
        kicker="Podcast"
        title={
          <>
            Vocation <em className="text-accent">Transformation.</em>
          </>
        }
        lede="Ordinary working Christians making extraordinary contributions to the places and the spaces where we work and live."
      />
      <section className="wrap grid gap-10 pb-20 md:grid-cols-12">
        <div className="space-y-5 md:col-span-7">
          <p>
            Ninety-nine episodes, from April 2024 through October 2026. Chuck hosts. A co-host is
            named in the current intro. [ASK CHUCK] whether that credit is Laura Jackson, Danise
            DiStasi, or both across the run. Do not lock a co-host until he says.
          </p>
          <p>
            The show is the recurring record of the same idea as the site. Work is the venue. The
            person is already deployed. The conversation is how.
          </p>
          <p className="text-muted">
            Apple, Spotify, and YouTube links are not guessed. [ASK CHUCK]
          </p>
        </div>
        <aside className="rounded-card bg-ink p-8 text-accent-ink md:col-span-5">
          <p className="font-serif text-6xl">99</p>
          <p className="mt-2 text-accent-ink/75">Episodes on the record used for this build.</p>
          <Link to="/contact" className="mt-8 inline-block text-sm font-medium underline">
            Guest or host note
          </Link>
        </aside>
      </section>
    </Shell>
  );
}
