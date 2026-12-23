import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Shell } from "@/components/site/shell";
import { SITE } from "@/components/site/schema";
import { getPost } from "@/lib/posts";

export const Route = createFileRoute("/writing/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Essay"} · Chuck Proudfit` },
      { name: "description", content: loaderData?.excerpt ?? "" },
    ],
    links: loaderData
      ? [{ rel: "canonical", href: `${SITE}/writing/${loaderData.slug}` }]
      : [],
  }),
  component: Essay,
  notFoundComponent: () => (
    <Shell>
      <div className="wrap py-24">
        <h1 className="font-serif text-5xl">That essay is not on this shelf.</h1>
        <Link to="/writing" className="mt-6 inline-block underline">
          Back to writing
        </Link>
      </div>
    </Shell>
  ),
});

function Essay() {
  const post = Route.useLoaderData();
  return (
    <Shell>
      <article className="wrap max-w-3xl py-16 md:py-24">
        <p className="label-kicker">
          <Link to="/writing">Writing</Link>
        </p>
        <h1 className="mt-4 font-serif text-5xl leading-[1.05] tracking-tight">{post.title}</h1>
        <p className="mt-4 text-muted">{post.date} · Chuck Proudfit</p>
        <div className="mt-10 space-y-6 text-lg">
          {post.body.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </div>
        <p className="mt-10 text-sm text-muted">
          First published on At Work On Purpose.{" "}
          <a href={post.sourceUrl} className="underline">
            Original
          </a>
        </p>
      </article>
    </Shell>
  );
}
