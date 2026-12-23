import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro, Shell } from "@/components/site/shell";
import { SITE } from "@/components/site/schema";

export const Route = createFileRoute("/speaking")({
  head: () => ({
    meta: [
      { title: "Speaking · Chuck Proudfit" },
      {
        name: "description",
        content:
          "Book Chuck Proudfit. Keynotes on The Choices Profile, BIZNISTRY, and citywide workplace ministry.",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE}/speaking` }],
  }),
  component: Speaking,
});

const talks = [
  {
    title: "The Choices Profile™",
    text: "Five choices. Integrate rather than isolate. Respond rather than resist. Commit rather than compromise. Serve rather than sit back. Steward rather than spend. A witness is built one choice at a time.",
  },
  {
    title: "BIZNISTRY®",
    text: "Business as ministry: dedicated, commissioned, biblical, integrated, and funding the next work. The joke that became the name started when SKILLSOURCE carried the ministry instead of a fundraiser.",
  },
  {
    title: "Citywide Workplace Ministry",
    text: "Not ministries that happen to share a zip code. One network across church homes, denominations, and sectors. The early church, still at work, in a city.",
  },
  {
    title: "Spiritual State of the Workplace",
    text: "The struggles working Christians actually name, and the solutions he draws from scripture. The list of struggles is marked VERIFY before it is printed as a canon.",
  },
  {
    title: "Return on Involvement™",
    text: "A grid for ministry at work, from Luke 10. Bless, fellowship, meet the felt need, proclaim, disciple. Credit Ed Silvoso’s Prayer Evangelism for the steps. The grid is Chuck’s application.",
  },
];

function Speaking() {
  return (
    <Shell>
      <PageIntro
        kicker="Speaking"
        title={
          <>
            Bring him into the <em className="text-accent">room.</em>
          </>
        }
        lede="Keynotes and working sessions for leaders who want Monday to count. He comes from the marketplace. He does not perform a church service and call it a keynote."
      />
      <section className="wrap grid gap-4 pb-16 md:grid-cols-2">
        {talks.map((talk) => (
          <article key={talk.title} className="rounded-card border border-line p-7">
            <h2 className="font-serif text-3xl tracking-tight">{talk.title}</h2>
            <p className="mt-3 text-muted">{talk.text}</p>
          </article>
        ))}
      </section>
      <section className="border-y border-line bg-paper-2">
        <div className="wrap grid gap-8 py-16 md:grid-cols-2">
          <div>
            <p className="label-kicker">Heard in public</p>
            <ul className="mt-4 space-y-3">
              <li>Faith@Work Summit keynote, 2017</li>
              <li>Lausanne Movement podcast, Work With Purpose, 2024</li>
              <li>iWork4Him</li>
              <li>XL Leadership Summit, Cincinnati</li>
              <li>Overcomers TV</li>
            </ul>
            <p className="mt-4 text-sm text-muted">
              A video reel is not cut yet. [ASK CHUCK] which talk should lead.
            </p>
          </div>
          <div className="flex flex-col justify-between rounded-card bg-ink p-8 text-accent-ink">
            <div>
              <p className="label-kicker text-accent-ink/60">Booking</p>
              <h2 className="mt-3 font-serif text-4xl">Tell him the room.</h2>
              <p className="mt-3 text-accent-ink/75">
                Audience, date, and what you want people to do on Monday. Fee and travel are not
                published. [ASK CHUCK]
              </p>
            </div>
            <Link
              to="/contact"
              className="mt-8 inline-flex w-fit rounded-full bg-accent px-6 py-3 font-medium text-accent-ink"
            >
              Book Chuck
            </Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}
