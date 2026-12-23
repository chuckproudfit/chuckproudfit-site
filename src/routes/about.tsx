import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, Shell } from "@/components/site/shell";
import { PERSON_ID, SITE } from "@/components/site/schema";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About · Chuck Proudfit" },
      {
        name: "description",
        content:
          "Who is Chuck Proudfit? Founder of SKILLSOURCE and At Work On Purpose. Harvard. Cincinnati. Faith at work.",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE}/about` }],
  }),
  component: About,
});

function About() {
  return (
    <Shell>
      <PageIntro
        kicker="About"
        title={
          <>
            A missionary from the <em className="text-accent">marketplace.</em>
          </>
        }
        lede="Chuck Proudfit came to faith because of his frustration with work. He has spent the years since helping other people take faith back into the work."
      />
      <article className="wrap grid gap-12 pb-20 md:grid-cols-12">
        <div className="space-y-6 text-[1.08rem] md:col-span-8">
          <p>
            Who is Chuck Proudfit? He is the founder and president of SKILLSOURCE®, and the founder
            of At Work On Purpose. The public name is Chuck Proudfit. He is not billed here as a
            thought leader. The work is plainer than that: strong leaders, healthy cultures, and
            working Christians who are deployed, not just employed.
          </p>
          <h2 className="pt-4 font-serif text-3xl">Boulder, then Harvard</h2>
          <p>
            He grew up in the Front Range of Colorado, the son of two English professors, in what
            he has called a happy but not a holy household. Religion was something other people
            had. At Harvard University he studied organizational development and, by the account
            used on the SKILLSOURCE and At Work On Purpose biographies, pioneered the school’s
            undergraduate organizational development curriculum. Friends from every major faith
            tradition seemed more grounded than he was. Their truths contradicted each other, and
            he noticed that truth does not contradict itself. That question sat on a back burner
            while a career started. His parents took a second mortgage to send him.
          </p>
          <p>
            [ASK CHUCK] Drive does not confirm Harvard Business School. This page says Harvard
            University until he says otherwise. Do not publish an HBS affiliation.
          </p>
          <h2 className="pt-4 font-serif text-3xl">The toilet paper, and the search</h2>
          <p>
            Procter & Gamble hired him out of Harvard and put him on White Cloud, an
            over-engineered toilet paper. The job that got him promoted was a sheet-count reduction
            marketed as new and improved. His mother said, “Chucky, you’re flushing your career
            down the toilet.” He has called it a midlife crisis in his twenties. A decade in
            general management followed, at Procter & Gamble, the Ernest & Julio Gallo Winery, and
            LensCrafters. The frustration with work opened a ten-year reading of the sources: the
            Quran, the Bhagavad Gita, the Torah, the New Testament, Confucius, Plato. He committed
            his life to Christ at 31. The year he gives is 1996. [ASK CHUCK] confirm the month
            before it is cut into stone.
          </p>
          <p>
            The New Testament, especially Acts, was his picture of church. The apostles came from
            the marketplace. Then he looked at the churches around him and saw people go to church
            on Sunday and to work on Monday, as if those were different lives. He has said he knew
            from his faith that he had to be faith-active at work, and he knew from the workplace
            that it did not want him to be. What was he supposed to do with that?
          </p>
          <h2 className="pt-4 font-serif text-3xl">Two doors</h2>
          <p>
            In 1995 he founded SKILLSOURCE®. The firm’s line, in his materials, is strong corporate
            leadership, healthy organizational culture, and winning workplace strategy. He has
            described it as a Christ-centered consultancy that still serves clients who are all
            over the map spiritually. That is the back door: earn the right to speak, then speak.
            The firm has received a Torch Award for business ethics from the Better Business
            Bureau. Client case studies with permission and numbers are not on this page yet.
            [ASK CHUCK]
          </p>
          <p>
            In 2003 he founded At Work On Purpose in Cincinnati. He has called it a twenty-first
            century expression of the first-century church at work: one network across church
            homes, denominations, zip codes, and ministries. He serves as president of the board.
            The ministry is a chapter of his life, not the whole site. The personal brand is the
            hub. The organizations live in the footer.
          </p>
          <p>
            He is an elder at Grace Chapel in Mason, Ohio, and an ordained pastor. He has taught as
            adjunct faculty at the Great Oaks Institute and at Cincinnati Christian University.
            Those roles stay on this page. They are not a business-card line.
          </p>
          <h2 className="pt-4 font-serif text-3xl">Boards, not a logo wall</h2>
          <p>
            The footer is the card. The names, from his materials: corporate leadership with
            Transform Our World; co-founder of NET, Neighborhoods Embracing Transformation; Good
            Cities; an executive or advisory seat at Self Sustaining Enterprises; a board seat at
            the Nuway Foundation in Nigeria. [ASK CHUCK] the public wording of each seat before anyone treats
            this list as a press bio.
          </p>
          <h2 className="pt-4 font-serif text-3xl">What he teaches</h2>
          <p>
            The mission he repeats is to restore full Christian commitment and contribution to the
            work world. The scale he will put next to it is one transformed work life at a time.
            The sentence under both is simple. God has not only employed people. He has deployed
            them. A position is the job. A platform is what God gave with it. Work is worship. The
            Hebrew word he uses is avodah, which means both.
          </p>
          <p>
            He will publish the ratio and not a frozen headcount. People spend one or two hours a
            week in church and forty to sixty hours a week at work. The average working Christian’s
            sphere of influence is several times larger than the average congregation. He does not
            want a single citywide total on this page until he approves the year and the study.
            Cincinnati numbers that have circulated in talks stay off the proof strip. [ASK CHUCK]
          </p>
          <p>
            Working Christians build a witness one choice at a time. The Choices Profile™, in the
            wording on the At Work On Purpose pages, is five choices the early church made:
            integrate rather than isolate, respond rather than resist, commit rather than
            compromise, serve rather than sit back, steward rather than spend. Talks sometimes
            flip the order of a pair. This page keeps the page wording until he locks it.
          </p>
          <p>
            BIZNISTRY® is his name for a business that is also ministry: a self-sustaining
            enterprise dedicated to God, commissioned for a kingdom purpose, operating on biblical
            principles, integrating ministry through the operation, and releasing a sustained flow
            of funds for further ministry. The name started as a joke. SKILLSOURCE profits carried
            the ministry, so the business was the tree. He co-wrote the book{" "}
            <em>BIZNISTRY: Transforming Lives Through Enterprise</em> with his pastor. [ASK CHUCK]
            the co-author’s name. He is the author of <em>Citywide Workplace Ministry in a Box</em>.
            A third title, Vocation Transformation, is not in print. Do not list it as a book.
          </p>
          <p>
            Citywide workplace ministry, in his distinction, is not the same thing as a handful of
            workplace ministries that happen to share a city. It is a network of networks that cuts
            across church homes, denominations, zip codes, and ministries, with workplace resources
            invested for the common good of the city. The workplace, he says, is the heart of a
            nation. The church scattered at work is still the church. He applies that idea. He does
            not claim to have invented it. When he teaches the Luke 10 steps, he credits Ed
            Silvoso’s Prayer Evangelism.
          </p>
          <h2 className="pt-4 font-serif text-3xl">The record, without the extras</h2>
          <p>
            A Christianity in Business case study discusses the Cincinnati model. The DOI is
            10.69492/cbar.v19i1.672. He holds a black belt in Tae Kwon Do under U.S. Olympic coach
            Hong Kong Kim. The story of that training is his to tell. Family details are not on
            this page. Public bios do not agree, and he has not approved a line. [ASK CHUCK]
          </p>
          <p>
            Cincinnati is the prototype, not the ceiling. The offer on this site is Chuck: the
            stage, the consulting, the writing, the podcast. At Work On Purpose remains at
            atworkonpurpose.org. SKILLSOURCE remains at skillsource.com. This site is the person.
          </p>
          <h2 className="pt-4 font-serif text-3xl">Who is Chuck Proudfit?</h2>
          <p>
            He is the founder and president of SKILLSOURCE®, started in 1995, and the founder of At
            Work On Purpose, started in Cincinnati in 2003. He helps leaders and cities put faith
            to work: strong leaders, healthy cultures, and working Christians who are deployed, not
            just employed.
          </p>
          <p>
            He studied at Harvard University. The biographies say organizational development, and
            that he pioneered the undergraduate curriculum. This site does not say Harvard Business
            School.
          </p>
          <p>
            Deployed, not just employed, is the line he wants remembered. God has not only employed
            people in the workplace. He has deployed them. Everyone at work has a position.
            Spiritually, God has given a platform.
          </p>
        </div>
        <aside className="h-fit rounded-card border border-line bg-paper-2 p-6 md:col-span-4">
          <p className="label-kicker">At a glance</p>
          <dl className="mt-4 space-y-4 text-sm">
            <Fact term="SKILLSOURCE®" detail="Founder and president, 1995" />
            <Fact term="At Work On Purpose" detail="Founder, 2003. Board president." />
            <Fact term="Education" detail="Harvard University. Not published as HBS." />
            <Fact term="Earlier work" detail="Procter & Gamble, Gallo, LensCrafters" />
            <Fact term="Award" detail="BBB Torch Award for business ethics" />
            <Fact term="Books" detail="BIZNISTRY®, co-author. Citywide Workplace Ministry in a Box." />
            <Fact term="Church" detail="Elder, Grace Chapel, Mason, Ohio" />
          </dl>
          <p className="mt-6 text-xs text-muted">Person @id {PERSON_ID}</p>
        </aside>
      </article>
    </Shell>
  );
}

function Fact({ term, detail }: { term: string; detail: string }) {
  return (
    <div>
      <dt className="font-medium">{term}</dt>
      <dd className="text-muted">{detail}</dd>
    </div>
  );
}
