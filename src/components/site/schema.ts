import { getPost, posts } from "@/lib/posts";

export const SITE = "https://chuckproudfit.com";
export const PERSON_ID = `${SITE}/#person`;
export const WEBSITE_ID = `${SITE}/#website`;
export const OG_IMAGE = `${SITE}/og.jpg`;
export const HEADSHOT_IMAGE = `${SITE}/images/chuck-proudfit-headshot.webp`;

const SKILLSOURCE_ID = `${SITE}/#skillsource`;
const AWOP_ID = `${SITE}/#awop`;
const MISSION_ID = `${SITE}/#mission2monday`;
const INSIDE_OUT_ID = `${SITE}/#inside-out`;
const TOW_ID = `${SITE}/#transform-our-world`;
const NET_ID = `${SITE}/#net`;
const GOOD_CITIES_ID = `${SITE}/#good-cities`;
const SSE_ID = `${SITE}/#self-sustaining-enterprises`;
const NUWAY_ID = `${SITE}/#nuway-foundation`;
const GRACE_CHAPEL_ID = `${SITE}/#grace-chapel`;
const HARVARD_ID = `${SITE}/#harvard`;
const GREAT_OAKS_ID = `${SITE}/#great-oaks`;
const CCU_ID = `${SITE}/#cincinnati-christian-university`;
const BIZNISTRY_ID = `${SITE}/#biznistry`;
const CITYWIDE_BOOK_ID = `${SITE}/#citywide-workplace-ministry-in-a-box`;
const PODCAST_ID = `${SITE}/#podcast`;
const CASE_STUDY_ID = `${SITE}/#cbar-case-study`;

const PERSON_DESCRIPTION =
  "Chuck Proudfit helps leaders and cities put faith to work: strong leaders, healthy cultures, and working Christians who are deployed, not just employed.";

type JsonLd = Record<string, unknown>;

function pageId(path: string) {
  return `${SITE}${path === "/" ? "/" : path}#webpage`;
}

function breadcrumbId(path: string) {
  return `${SITE}${path === "/" ? "/" : path}#breadcrumb`;
}

function abs(path: string) {
  return path === "/" ? `${SITE}/` : `${SITE}${path}`;
}

const imageObject: JsonLd = {
  "@type": "ImageObject",
  "@id": `${SITE}/#og-image`,
  url: OG_IMAGE,
  contentUrl: OG_IMAGE,
  width: 1200,
  height: 630,
  caption: "Chuck Proudfit",
};

const person: JsonLd = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Chuck Proudfit",
  alternateName: ["Charles Proudfit"],
  givenName: "Chuck",
  familyName: "Proudfit",
  url: SITE,
  description: PERSON_DESCRIPTION,
  jobTitle: [
    "Founder and President, SKILLSOURCE",
    "Founder, At Work On Purpose",
    "President of the Board, At Work On Purpose",
  ],
  image: HEADSHOT_IMAGE,
  alumniOf: { "@id": HARVARD_ID },
  award: "BBB Torch Award for business ethics",
  knowsAbout: [
    "faith and work",
    "organizational development",
    "leadership",
    "workplace ministry",
    "citywide workplace ministry",
    "BIZNISTRY",
    "The Choices Profile",
    "healthy organizational culture",
    "workplace strategy",
  ],
  worksFor: { "@id": SKILLSOURCE_ID },
  affiliation: [
    { "@id": AWOP_ID },
    { "@id": MISSION_ID },
    { "@id": INSIDE_OUT_ID },
    { "@id": TOW_ID },
    { "@id": SSE_ID },
    { "@id": NUWAY_ID },
    { "@id": GOOD_CITIES_ID },
    { "@id": GREAT_OAKS_ID },
    { "@id": CCU_ID },
  ],
  memberOf: [{ "@id": GRACE_CHAPEL_ID }, { "@id": NET_ID }],
  sameAs: [
    "https://atworkonpurpose.org/about-us/chuck-proudfit/",
    "https://atworkonpurpose.org/author/chuck/",
  ],
  subjectOf: [
    { "@id": CASE_STUDY_ID },
    { "@id": BIZNISTRY_ID },
    { "@id": CITYWIDE_BOOK_ID },
    { "@id": PODCAST_ID },
  ],
};

const organizations: JsonLd[] = [
  {
    "@type": "Organization",
    "@id": SKILLSOURCE_ID,
    name: "SKILLSOURCE",
    alternateName: "SKILLSOURCE®",
    url: "https://skillsource.com/",
    foundingDate: "1995",
    founder: { "@id": PERSON_ID },
    employee: { "@id": PERSON_ID },
    award: "BBB Torch Award for business ethics",
    description:
      "SKILLSOURCE is Chuck Proudfit’s consultancy. Strong leaders, healthy cultures, winning workplace strategy.",
  },
  {
    "@type": "Organization",
    "@id": AWOP_ID,
    name: "At Work On Purpose",
    alternateName: "At Work on Purpose",
    url: "https://atworkonpurpose.org/",
    foundingDate: "2003",
    founder: { "@id": PERSON_ID },
    description:
      "A Cincinnati-based workplace ministry founded by Chuck Proudfit. He serves as president of the board.",
    location: {
      "@type": "Place",
      name: "Cincinnati",
    },
  },
  {
    "@type": "Organization",
    "@id": MISSION_ID,
    name: "Mission to Monday",
    alternateName: ["Mission2Monday"],
    url: "https://atworkonpurpose.org/mission2monday/",
  },
  {
    "@type": "Organization",
    "@id": INSIDE_OUT_ID,
    name: "Inside Out",
  },
  {
    "@type": "Organization",
    "@id": TOW_ID,
    name: "Transform Our World",
    url: "https://www.transformourworld.org/",
  },
  {
    "@type": "Organization",
    "@id": NET_ID,
    name: "NET, Neighborhoods Embracing Transformation",
    alternateName: "NET",
    founder: { "@id": PERSON_ID },
  },
  {
    "@type": "Organization",
    "@id": GOOD_CITIES_ID,
    name: "Good Cities",
  },
  {
    "@type": "Organization",
    "@id": SSE_ID,
    name: "Self Sustaining Enterprises",
  },
  {
    "@type": "Organization",
    "@id": NUWAY_ID,
    name: "Nuway Foundation",
  },
  {
    "@type": "Church",
    "@id": GRACE_CHAPEL_ID,
    name: "Grace Chapel",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mason",
      addressRegion: "OH",
    },
  },
  {
    "@type": "CollegeOrUniversity",
    "@id": HARVARD_ID,
    name: "Harvard University",
  },
  {
    "@type": "EducationalOrganization",
    "@id": GREAT_OAKS_ID,
    name: "Great Oaks Institute",
  },
  {
    "@type": "CollegeOrUniversity",
    "@id": CCU_ID,
    name: "Cincinnati Christian University",
  },
];

const books: JsonLd[] = [
  {
    "@type": "Book",
    "@id": BIZNISTRY_ID,
    name: "BIZNISTRY: Transforming Lives Through Enterprise",
    author: { "@id": PERSON_ID },
    url: `${SITE}/books`,
  },
  {
    "@type": "Book",
    "@id": CITYWIDE_BOOK_ID,
    name: "Citywide Workplace Ministry in a Box",
    author: { "@id": PERSON_ID },
    url: `${SITE}/books`,
  },
];

const podcast: JsonLd = {
  "@type": "PodcastSeries",
  "@id": PODCAST_ID,
  name: "Vocation Transformation",
  url: `${SITE}/podcast`,
  author: { "@id": PERSON_ID },
  description:
    "Ordinary working Christians making extraordinary contributions to the places and the spaces where we work and live.",
  numberOfEpisodes: 99,
  startDate: "2024-04",
  endDate: "2026-10",
  inLanguage: "en-US",
};

const caseStudy: JsonLd = {
  "@type": "ScholarlyArticle",
  "@id": CASE_STUDY_ID,
  name: "Christianity in Business case study of the Cincinnati model",
  url: "https://doi.org/10.69492/cbar.v19i1.672",
  sameAs: "https://doi.org/10.69492/cbar.v19i1.672",
  about: { "@id": PERSON_ID },
};

const website: JsonLd = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE,
  name: "Chuck Proudfit",
  description: PERSON_DESCRIPTION,
  inLanguage: "en-US",
  publisher: { "@id": PERSON_ID },
  author: { "@id": PERSON_ID },
  image: { "@id": `${SITE}/#og-image` },
};

const interviews: JsonLd[] = [
  {
    "@type": "PodcastEpisode",
    "@id": `${SITE}/#interview-lausanne`,
    name: "Work With Purpose, 2024",
    url: "https://lausanne.org/podcast/work-with-purpose-kingdom-impact-through-your-workplace-with-chuck-proudfit",
    actor: { "@id": PERSON_ID },
    about: { "@id": PERSON_ID },
  },
  {
    "@type": "VideoObject",
    "@id": `${SITE}/#interview-faith-at-work-summit`,
    name: "Faith@Work Summit citywide marketplace ministry keynote, 2017",
    url: "https://www.youtube.com/watch?v=4ccUfj7yNG0",
    about: { "@id": PERSON_ID },
  },
  {
    "@type": "PodcastEpisode",
    "@id": `${SITE}/#interview-iwork4him`,
    name: "iWork4Him bonus interview, 2021",
    url: "https://www.iwork4him.com/podcast/2021/12/bonus-interview-with-iwork4him-author-chuck-proudfit",
    actor: { "@id": PERSON_ID },
    about: { "@id": PERSON_ID },
  },
  {
    "@type": "VideoObject",
    "@id": `${SITE}/#interview-overcomers-tv`,
    name: "Overcomers TV interview, 2026",
    url: "https://www.youtube.com/watch?v=FMULdvZ3SnM",
    about: { "@id": PERSON_ID },
  },
];

const aboutFaq: JsonLd = {
  "@type": "FAQPage",
  "@id": `${SITE}/about#faq`,
  url: `${SITE}/about`,
  isPartOf: { "@id": pageId("/about") },
  about: { "@id": PERSON_ID },
  mainEntity: [
    {
      "@type": "Question",
      name: "Who is Chuck Proudfit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Chuck Proudfit is the founder and president of SKILLSOURCE, started in 1995, and the founder of At Work On Purpose, started in Cincinnati in 2003. He helps leaders and cities put faith to work: strong leaders, healthy cultures, and working Christians who are deployed, not just employed.",
      },
    },
    {
      "@type": "Question",
      name: "Where did Chuck Proudfit study?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "He studied at Harvard University. The biographies say organizational development, and that he pioneered the undergraduate curriculum.",
      },
    },
    {
      "@type": "Question",
      name: "What does deployed, not just employed mean?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "God has not only employed people in the workplace. He has deployed them. Everyone at work has a position. Spiritually, God has given a platform.",
      },
    },
  ],
};

const routes: Record<
  string,
  { type: string; name: string; description: string; crumb: string }
> = {
  "/": {
    type: "ProfilePage",
    name: "Chuck Proudfit",
    description: PERSON_DESCRIPTION,
    crumb: "Home",
  },
  "/about": {
    type: "AboutPage",
    name: "About Chuck Proudfit",
    description:
      "Who is Chuck Proudfit? Founder of SKILLSOURCE and At Work On Purpose. Harvard. Cincinnati. Faith at work.",
    crumb: "About",
  },
  "/speaking": {
    type: "WebPage",
    name: "Speaking · Chuck Proudfit",
    description:
      "Book Chuck Proudfit. Keynotes on The Choices Profile, BIZNISTRY, and citywide workplace ministry.",
    crumb: "Speaking",
  },
  "/consulting": {
    type: "WebPage",
    name: "Consulting · Chuck Proudfit",
    description:
      "SKILLSOURCE is Chuck Proudfit’s consultancy. Strong leaders, healthy cultures, winning workplace strategy. Founded 1995.",
    crumb: "Consulting",
  },
  "/writing": {
    type: "CollectionPage",
    name: "Writing · Chuck Proudfit",
    description: "Essays by Chuck Proudfit. Republished from At Work On Purpose, in his words.",
    crumb: "Writing",
  },
  "/books": {
    type: "CollectionPage",
    name: "Books · Chuck Proudfit",
    description:
      "BIZNISTRY, co-author. Citywide Workplace Ministry in a Box, author. Vocation Transformation is unpublished.",
    crumb: "Books",
  },
  "/podcast": {
    type: "WebPage",
    name: "Podcast · Chuck Proudfit",
    description:
      "Vocation Transformation with Chuck Proudfit. Ordinary working Christians. Extraordinary contribution. 99 episodes, 2024–2026.",
    crumb: "Podcast",
  },
  "/media": {
    type: "WebPage",
    name: "Media · Chuck Proudfit",
    description: "Interviews, a case study, and a short bio for hosts booking Chuck Proudfit.",
    crumb: "Media",
  },
  "/contact": {
    type: "ContactPage",
    name: "Book Chuck · Chuck Proudfit",
    description: "Book Chuck Proudfit for speaking, consulting, or a media request.",
    crumb: "Book Chuck",
  },
};

function crumbs(path: string, leafName: string): JsonLd {
  const items: JsonLd[] = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${SITE}/`,
    },
  ];
  if (path !== "/") {
    if (path.startsWith("/writing/") && path !== "/writing") {
      items.push({
        "@type": "ListItem",
        position: 2,
        name: "Writing",
        item: `${SITE}/writing`,
      });
      items.push({
        "@type": "ListItem",
        position: 3,
        name: leafName,
        item: abs(path),
      });
    } else {
      items.push({
        "@type": "ListItem",
        position: 2,
        name: leafName,
        item: abs(path),
      });
    }
  }
  return {
    "@type": "BreadcrumbList",
    "@id": breadcrumbId(path),
    itemListElement: items,
  };
}

function webpage(path: string, type: string, name: string, description: string): JsonLd {
  const node: JsonLd = {
    "@type": type,
    "@id": pageId(path),
    url: abs(path),
    name,
    description,
    inLanguage: "en-US",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
    breadcrumb: { "@id": breadcrumbId(path) },
    primaryImageOfPage: { "@id": `${SITE}/#og-image` },
  };
  if (type === "ProfilePage" || type === "AboutPage") {
    node.mainEntity = { "@id": PERSON_ID };
  }
  if (path === "/consulting") {
    node.about = [{ "@id": PERSON_ID }, { "@id": SKILLSOURCE_ID }];
    node.mainEntity = { "@id": SKILLSOURCE_ID };
  }
  if (path === "/podcast") {
    node.mainEntity = { "@id": PODCAST_ID };
  }
  if (path === "/books") {
    node.mainEntity = [{ "@id": BIZNISTRY_ID }, { "@id": CITYWIDE_BOOK_ID }];
  }
  if (path === "/writing") {
    node.mainEntity = {
      "@type": "ItemList",
      itemListElement: posts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE}/writing/${post.slug}`,
        name: post.title,
      })),
    };
  }
  if (path === "/media") {
    node.mainEntity = interviews.map((item) => ({ "@id": item["@id"] }));
  }
  return node;
}

function articleGraph(path: string): JsonLd[] {
  const slug = path.slice("/writing/".length);
  const post = getPost(slug);
  if (!post) {
    return [
      webpage(path, "WebPage", "Essay · Chuck Proudfit", "That essay is not on this shelf."),
      crumbs(path, "Essay"),
    ];
  }
  const articleId = `${SITE}/writing/${post.slug}#article`;
  return [
    {
      ...webpage(
        path,
        "WebPage",
        `${post.title} · Chuck Proudfit`,
        post.excerpt,
      ),
      mainEntity: { "@id": articleId },
    },
    crumbs(path, post.title),
    {
      "@type": "Article",
      "@id": articleId,
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      author: { "@id": PERSON_ID },
      publisher: { "@id": PERSON_ID },
      image: { "@id": `${SITE}/#og-image` },
      inLanguage: "en-US",
      isPartOf: { "@id": WEBSITE_ID },
      mainEntityOfPage: { "@id": pageId(path) },
      url: `${SITE}/writing/${post.slug}`,
      sameAs: post.sourceUrl,
    },
  ];
}

function pageNodes(pathname: string): JsonLd[] {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path.startsWith("/writing/") && path !== "/writing") {
    return articleGraph(path);
  }
  const route = routes[path] ?? {
    type: "WebPage",
    name: "Chuck Proudfit",
    description: PERSON_DESCRIPTION,
    crumb: "Chuck Proudfit",
  };
  const nodes: JsonLd[] = [
    webpage(path, route.type, route.name, route.description),
    crumbs(path, route.crumb),
  ];
  if (path === "/about") nodes.push(aboutFaq);
  if (path === "/media") nodes.push(...interviews);
  return nodes;
}

export function schemaGraph(pathname: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      website,
      imageObject,
      person,
      ...organizations,
      ...books,
      podcast,
      caseStudy,
      ...pageNodes(pathname),
    ],
  };
}
