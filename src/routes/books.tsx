import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, Shell } from "@/components/site/shell";
import { SITE } from "@/components/site/schema";

export const Route = createFileRoute("/books")({
  head: () => ({
    meta: [
      { title: "Books · Chuck Proudfit" },
      {
        name: "description",
        content:
          "BIZNISTRY, co-author. Citywide Workplace Ministry in a Box, author. Vocation Transformation is unpublished.",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE}/books` }],
  }),
  component: Books,
});

function Books() {
  return (
    <Shell>
      <PageIntro
        kicker="Books"
        title={
          <>
            Two in print. One still <em className="text-accent">open.</em>
          </>
        }
        lede="Buy links stay off this page until Chuck confirms the editions he wants cited."
      />
      <section className="wrap grid gap-4 pb-20 md:grid-cols-3">
        <Book
          mark="Co-author"
          title="BIZNISTRY: Transforming Lives Through Enterprise"
          text="Business as ministry, written with his pastor. [ASK CHUCK] the co-author credit and the Amazon edition."
        />
        <Book
          mark="Author"
          title="Citywide Workplace Ministry in a Box"
          text="The city model as a toolkit. [ASK CHUCK] where to send a reader."
        />
        <Book
          mark="VERIFY"
          title="Vocation Transformation"
          text="An unpublished book under the same name as the podcast. Do not list it as in print."
        />
      </section>
    </Shell>
  );
}

function Book({ mark, title, text }: { mark: string; title: string; text: string }) {
  return (
    <article className="flex flex-col rounded-card border border-line p-7">
      <p className="label-kicker">{mark}</p>
      <h2 className="mt-4 font-serif text-3xl leading-tight">{title}</h2>
      <p className="mt-4 text-muted">{text}</p>
    </article>
  );
}
