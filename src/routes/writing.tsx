import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro, Shell } from "@/components/site/shell";
import { SITE } from "@/components/site/schema";
import { posts } from "@/lib/posts";

export const Route = createFileRoute("/writing")({
  head: () => ({
    meta: [
      { title: "Writing · Chuck Proudfit" },
      {
        name: "description",
        content: "Essays by Chuck Proudfit. Republished from At Work On Purpose, in his words.",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE}/writing` }],
  }),
  component: Writing,
});

function Writing() {
  return (
    <Shell>
      <PageIntro
        kicker="Writing"
        title={
          <>
            In his <em className="text-accent">words.</em>
          </>
        }
        lede="Essays from the archive, to start. Each one links back to the original on At Work On Purpose. The books are on their own page."
      />
      <p className="wrap pb-6 text-sm">
        <Link to="/books" className="font-medium underline-offset-4 hover:underline">
          BIZNISTRY® and Citywide Workplace Ministry in a Box
        </Link>
      </p>
      <ul className="wrap divide-y divide-line border-y border-line pb-20">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              to="/writing/$slug"
              params={{ slug: post.slug }}
              className="grid gap-2 py-8 md:grid-cols-12"
            >
              <time className="text-sm text-muted md:col-span-2">{post.date}</time>
              <span className="font-serif text-3xl tracking-tight md:col-span-5">{post.title}</span>
              <span className="text-muted md:col-span-5">{post.excerpt}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
