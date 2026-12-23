import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/site/shell";
import { SITE } from "@/components/site/schema";
import { posts } from "@/lib/posts";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Chuck Proudfit" },
      {
        name: "description",
        content:
          "Chuck Proudfit helps leaders and cities put faith to work: strong leaders, healthy cultures, and working Christians who are deployed, not just employed.",
      },
    ],
    links: [
      { rel: "canonical", href: `${SITE}/` },
      {
        rel: "preload",
        as: "image",
        href: "/images/chuck-proudfit-headshot.webp",
        type: "image/webp",
        imageSrcSet:
          "/images/chuck-proudfit-headshot-800.webp 800w, /images/chuck-proudfit-headshot.webp 1024w",
        imageSizes:
          "(min-width: 768px) calc((min(1120px, 100vw - 2.5rem) - 3rem) * 5 / 12), calc(100vw - 2.5rem)",
        fetchPriority: "high",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <Shell>
      <section className="wrap grid items-end gap-12 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-7">
          <p className="label-kicker">Founder, SKILLSOURCE®</p>
          <h1 className="mt-5 font-serif text-[3.4rem] leading-[0.95] tracking-tight md:text-[5.4rem]">
            Put faith
            <br />
            to <em className="font-medium text-accent">work.</em>
          </h1>
          <p className="mt-8 max-w-xl text-xl leading-relaxed text-ink/80">
            Chuck Proudfit helps leaders and cities put faith to work: strong leaders, healthy
            cultures, and working Christians who are deployed, not just employed.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="rounded-full bg-accent px-6 py-3 font-medium text-accent-ink"
            >
              Book Chuck
            </Link>
            <Link
              to="/about"
              className="rounded-full border border-line px-6 py-3 font-medium"
            >
              About Chuck
            </Link>
          </div>
        </div>
        <aside className="md:col-span-5">
          <img
            src="/images/chuck-proudfit-headshot.webp"
            srcSet="/images/chuck-proudfit-headshot-800.webp 800w, /images/chuck-proudfit-headshot.webp 1024w"
            sizes="(min-width: 768px) calc((min(1120px, 100vw - 2.5rem) - 3rem) * 5 / 12), calc(100vw - 2.5rem)"
            width={1024}
            height={1024}
            alt="Chuck Proudfit"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="aspect-[4/5] w-full rounded-card object-cover object-top"
          />
        </aside>
      </section>

      <section className="border-y border-line bg-paper-2">
        <div className="wrap py-14">
          <p className="label-kicker">Proof</p>
          <div className="mt-8 grid gap-10 md:grid-cols-3">
            <Stat
              figure="1995"
              text="SKILLSOURCE® founded. Strong leaders, healthy cultures, winning workplace strategy."
            />
            <Stat
              figure="2003"
              text="At Work On Purpose founded in Cincinnati. Chuck is president of the board."
            />
            <Stat
              figure="99"
              text="Episodes of Vocation Transformation, April 2024 through October 2026."
            />
          </div>
        </div>
      </section>

      <section className="wrap py-20">
        <p className="label-kicker">Work with Chuck</p>
        <h2 className="mt-3 max-w-xl font-serif text-4xl tracking-tight md:text-5xl">
          Speaking, consulting, and the writing.
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <Offer
            to="/speaking"
            kicker="Speaking"
            title="A room, a city, a Monday"
            text="Keynotes on The Choices Profile™, BIZNISTRY®, and citywide workplace ministry."
          />
          <Offer
            to="/consulting"
            kicker="Consulting"
            title="SKILLSOURCE®, his firm"
            text="Leadership, culture, and strategy for organizations that want the work to last."
          />
          <Offer
            to="/writing"
            kicker="Writing"
            title="Read it in his words"
            text="Essays from the archive, two books, and the Vocation Transformation podcast."
          />
        </div>
      </section>

      <section className="bg-ink text-accent-ink">
        <div className="wrap grid gap-8 py-20 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="label-kicker text-accent-ink/60">The line</p>
            <h2 className="mt-4 font-serif text-5xl leading-[1.02] tracking-tight md:text-6xl">
              Deployed, not just <em>employed.</em>
            </h2>
          </div>
          <p className="text-lg text-accent-ink/80 md:col-span-5">
            God has not only employed people in the workplace. He has deployed them. A position is
            the job. A platform is what he gives with it.
          </p>
        </div>
      </section>

      <section className="wrap py-20">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="label-kicker">Writing</p>
            <h2 className="mt-3 font-serif text-4xl tracking-tight">From the archive</h2>
          </div>
          <Link to="/writing" className="text-sm font-medium underline-offset-4 hover:underline">
            All essays
          </Link>
        </div>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {posts.slice(0, 4).map((post) => (
            <li key={post.slug}>
              <Link
                to="/writing/$slug"
                params={{ slug: post.slug }}
                className="grid gap-2 py-6 md:grid-cols-12 md:items-baseline"
              >
                <time className="text-sm text-muted md:col-span-2">{post.date}</time>
                <span className="font-serif text-2xl md:col-span-6">{post.title}</span>
                <span className="text-muted md:col-span-4">{post.excerpt}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-card border border-line bg-paper-2 px-8 py-10">
          <div>
            <p className="label-kicker">Next</p>
            <p className="mt-2 font-serif text-3xl">Bring Chuck into the room.</p>
          </div>
          <Link
            to="/contact"
            className="rounded-full bg-accent px-6 py-3 font-medium text-accent-ink"
          >
            Book Chuck
          </Link>
        </div>
      </section>
    </Shell>
  );
}

function Stat({ figure, text }: { figure: string; text: string }) {
  return (
    <div>
      <p className="font-serif text-5xl tracking-tight">{figure}</p>
      <p className="mt-3 text-muted">{text}</p>
    </div>
  );
}

function Offer({
  to,
  kicker,
  title,
  text,
}: {
  to: "/speaking" | "/consulting" | "/writing";
  kicker: string;
  title: string;
  text: string;
}) {
  return (
    <Link to={to} className="flex flex-col rounded-card border border-line bg-paper p-7 hover:bg-paper-2">
      <p className="label-kicker">{kicker}</p>
      <h3 className="mt-4 font-serif text-3xl tracking-tight">{title}</h3>
      <p className="mt-3 flex-1 text-muted">{text}</p>
      <span className="mt-6 text-sm font-medium">Learn more</span>
    </Link>
  );
}
