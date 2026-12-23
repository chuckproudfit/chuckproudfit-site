import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, Shell } from "@/components/site/shell";
import { SITE } from "@/components/site/schema";

export const Route = createFileRoute("/media")({
  head: () => ({
    meta: [
      { title: "Media · Chuck Proudfit" },
      {
        name: "description",
        content: "Interviews, a case study, and a short bio for hosts booking Chuck Proudfit.",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE}/media` }],
  }),
  component: Media,
});

const clips = [
  ["Lausanne Movement", "Work With Purpose, 2024", "https://lausanne.org/podcast/work-with-purpose-kingdom-impact-through-your-workplace-with-chuck-proudfit"],
  ["Faith@Work Summit", "Citywide marketplace ministry keynote, 2017", "https://www.youtube.com/watch?v=4ccUfj7yNG0"],
  ["iWork4Him", "Bonus interview, 2021", "https://www.iwork4him.com/podcast/2021/12/bonus-interview-with-iwork4him-author-chuck-proudfit"],
  ["Overcomers TV", "Chuck Proudfit interview, 2026", "https://www.youtube.com/watch?v=FMULdvZ3SnM"],
  ["CBAR case study", "DOI 10.69492/cbar.v19i1.672", "https://doi.org/10.69492/cbar.v19i1.672"],
];

function Media() {
  return (
    <Shell>
      <PageIntro
        kicker="Media"
        title={
          <>
            For the <em className="text-accent">host.</em>
          </>
        }
        lede="A short bio, the long one on About, and the interviews already public. Headshots are not in this preview."
      />
      <section className="wrap grid gap-12 pb-20 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="label-kicker">Short bio</p>
          <p className="mt-4">
            Chuck Proudfit is the founder and president of SKILLSOURCE® and the founder of At Work
            On Purpose. He helps leaders and cities put faith to work. He studied organizational
            development at Harvard University, then worked in general management at Procter &
            Gamble, Gallo, and LensCrafters. He is the co-author of BIZNISTRY and the author of
            Citywide Workplace Ministry in a Box.
          </p>
          <p className="mt-4 text-sm text-muted">
            Do not add Harvard Business School. Do not add family. [ASK CHUCK] for a downloadable
            headshot and a one-paragraph bio he has signed.
          </p>
        </div>
        <ul className="divide-y divide-line border-y border-line md:col-span-7">
          {clips.map(([name, detail, href]) => (
            <li key={href} className="py-4">
              <a href={href} className="font-medium hover:underline">
                {name}
              </a>
              <p className="text-sm text-muted">{detail}</p>
            </li>
          ))}
        </ul>
      </section>
    </Shell>
  );
}
