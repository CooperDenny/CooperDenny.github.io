// Everything the site says about Cooper — data only (types: content/types.ts,
// derived views: content/selectors.ts). The home page and the printable CV both
// render from this file, so they can never drift apart. Edit content here, not in JSX.
//
// Rule for this file: every claim must be traceable to something real — a role,
// a write-up under public/projects/, or a published result. No invented metrics.

import { pageHref, pageTitle, type PageSlug } from '@/content/catalog';
import identity from '@/content/identity.json';
import type {
  Education,
  FeaturedProject,
  Job,
  Link,
  Profile,
  Project,
  SkillGroup,
} from '@/content/types';

/** A home-page card for a project that has its own /projects/<slug>/ page: title and URL come from the catalog. */
function pageProject(
  slug: PageSlug,
  { linkLabel, moreLinks = [], ...card }: Omit<Project, 'slug' | 'title' | 'links'> & { linkLabel: string; moreLinks?: Link[] },
): Project {
  return { slug, title: pageTitle(slug), ...card, links: [{ label: linkLabel, href: pageHref(slug) }, ...moreLinks] };
}

/** Identity, hero copy and contact details. */
export const profile: Profile = {
  name: identity.name,
  role: identity.role,
  employer: identity.employer,
  location: identity.location,
  /** Large PNG kept for JSON-LD and the share card. */
  photo: '/images/hero-image.png',
  avatarWebp: '/images/hero-avatar.webp',
  portrait: { src: '/images/hero-image.webp', srcSmall: '/images/hero-avatar.webp', width: 576, height: 576 },
  headline:
    'I build machine-learning models, data pipelines and analytics products for community sport.',
  pitch:
    'At PlayHQ, the platform behind community sport in multiple countries, I own the reporting product used by 50,000+ people at 15,000+ sporting organisations. I also built the churn model that flags players unlikely to return next season, and why, so clubs can act early.',
  resumeSummary:
    'Data Scientist with 2+ years at PlayHQ across machine learning, analytics engineering and analytics products in community sport. Owns a reporting product used by 50,000+ people and built the churn model end to end in Snowflake. Monash Applied Data Science graduate (Distinction average).',
  contact: {
    email: 'cooper.denny@icloud.com',
    linkedin: { href: 'https://www.linkedin.com/in/cooper-denny/', handle: 'in/cooper-denny' },
    github: { href: 'https://github.com/CooperDenny', handle: 'CooperDenny' },
    x: { href: 'https://x.com/coopercdenny', handle: '@CooperCDenny' },
    instagram: { href: 'https://www.instagram.com/cooper.denny/', handle: '@cooper.denny' },
    facebook: { href: 'https://www.facebook.com/share/1MuhUnZd65/', handle: identity.name },
    spotify: { href: 'https://open.spotify.com/user/cooper.denny', handle: 'cooper.denny' },
    phone: '0478 944 105',
  },
};

/** Jobs, most recent first. Within a job, `roles` are most recent first. */
export const experience: Job[] = [
  {
    company: 'PlayHQ',
    logo: '/images/logo-playhq.webp',
    logoAlt: 'PlayHQ logo',
    employmentType: 'Full-time',
    roles: [
      { title: 'Data Scientist', start: 'Jul 2026', end: 'Present' },
      { title: 'Junior Data Scientist', start: 'Nov 2024', end: 'Jul 2026' },
    ],
    summary:
      'Sports-tech platform running tens of thousands of community games a week across multiple countries.',
    highlights: [
      'Own AnalyticsHQ, PlayHQ’s Omni-based reporting product, used by **50,000+ people at 15,000+ local sporting organisations**, with an AI assistant that answers questions in plain English.',
      'Rebuilt churn prediction inside Snowflake: a 286-feature dbt dataset over 2M+ participant-seasons, XGBoost trained and scored in Snowpark (**0.81 ROC AUC on unseen seasons**), and TreeSHAP reasons for each score.',
      'Built the dashboards on the Admin Portal home page, among them Registrations, Finances, Retention, Season Readiness, Child Safety, Concussion and Memberships, with French versions for Canada.',
      'Rebuilt the Report Builder: **63 topics across 11 domains**, every pre-built report carried over, and game-level statistics and custom registration questions reportable for the first time.',
      'Built the Finances dashboard treasurers use to **reconcile payouts to bank deposits** and track refunds, instalments and shop sales, plus Finance’s revenue and invoicing dashboards.',
      'Helped set up self-serve analytics, and build **data shares for national bodies such as AFL and Cricket Australia**.',
    ],
    stack: ['SQL', 'Python', 'dbt', 'Snowflake', 'Snowpark', 'XGBoost', 'Omni', 'Lightdash', 'Tableau'],
  },
  {
    company: 'Boccia Australia',
    logo: '/images/logo-boccia.webp',
    logoAlt: 'Boccia Australia logo',
    employmentType: 'Contract',
    roles: [{ title: 'Data Support & App Developer', start: 'Jul 2024', end: 'Sep 2024' }],
    summary:
      'Paris 2024 Paralympic campaign — Australia’s best-ever Boccia result (two silver medals).',
    highlights: [
      'Extended the team’s R Shiny match-analysis app to cover Pairs and Teams events.',
      'Migrated historical match data into Snowflake so it could be queried at scale.',
      'Worked alongside analysts from the AIS, VIS and Paralympics Australia.',
    ],
    stack: ['R', 'R Shiny', 'Snowflake'],
  },
  {
    company: 'Victorian Institute of Sport',
    logo: '/images/logo-vis.webp',
    logoAlt: 'Victorian Institute of Sport logo',
    employmentType: 'Internship',
    roles: [{ title: 'Data Science Intern', start: 'Jul 2023', end: 'Oct 2023' }],
    summary: 'High-performance sport analytics for elite athletes.',
    highlights: [
      'Built an R Shiny performance-analysis app with filterable dashboards that **replaced Hudl Sportscode, a paid tool**.',
      'Cleaned and integrated historical match data to power it.',
      'Worked directly with stakeholders in a high-performance environment.',
    ],
    stack: ['R', 'R Shiny'],
  },
];

/** The Brownlow model: one entry for every season. It leads the CV; on the home page it is one project of many (D42). */
export const featuredProject: FeaturedProject = {
  slug: 'afl-brownlow',
  title: 'AFL Brownlow Medal Prediction Model',
  oneLiner:
    'Predicts the 3-2-1 umpire votes for every player in every game. Before the 2026 count it had Nick Daicos winning on 50 votes. He won with a record 47.',
  summary:
    'Predicts the 3-2-1 umpire votes for every player in every AFL game, then rolls them up into a season leaderboard. Before the 2026 count it had Nick Daicos winning on 50 votes; he won with a record 47.',
  metrics: [
    {
      value: 'r = 0.94',
      label: 'Predicted vs actual season vote tallies (2026)',
      short: 'Season-tally correlation',
      sentence: 'r = 0.94 between predicted and actual season tallies',
    },
    {
      value: '1.8',
      label: 'Mean absolute error, votes per player',
      short: 'Avg error (votes)',
      sentence: 'MAE of 1.8 votes per player',
    },
    {
      value: '71%',
      label: 'Games where the model picked the 3-vote player, from 46 on the field',
      short: '3-vote player found',
      sentence: 'the 3-vote player identified in 71% of games',
    },
  ],
  iteration:
    'Across 2018–2026 it found the 3-vote player in 62% of games, against 55% for coaches’ votes alone. 2026 was its best season, and the first in which umpires saw player statistics before voting.',
  stack: ['R', 'Ordinal regression', 'tidyverse', 'Feature engineering'],
  image: {
    src: '/images/projects/brownlow.webp',
    alt: 'The 2026 model’s top five players with their photos, predicted and actual votes: Nick Daicos first in both, 50 predicted and 47 actual',
  },
  onResume: true,
  links: [
    { label: '2026 write-up', href: pageHref('afl-brownlow-2026') },
    { label: '2025 write-up', href: pageHref('afl-brownlow-2025') },
    { label: '2024 write-up', href: pageHref('afl-brownlow-2024') },
    { label: '2023 write-up', href: pageHref('afl-brownlow-2023') },
  ],
};

/** Every other project, in display order. Older ones sit last, without `onResume`, so they stay off the CV. */
export const projects: Project[] = [
  pageProject('eildon-park-cricket-club', {
    oneLiner: 'Designed, built and still run my cricket club’s platform: every senior season since 1989/90 joined to live Play Cricket data, plus an admin portal, email, video and an MCP server.',
    summary:
      'Built and run epcc.org.au solo with Claude Code (531 commits and 131 PRs in its first eight months): 36 seasons of club records joined to 1,100+ Play Cricket scorecards and live data for 800+ player pages, plus an invite-only admin portal, SES email platform, in-browser MP4 highlights editor and a public MCP server.',
    stack: ['Data modelling', 'Play Cricket API', 'Next.js', 'Supabase', 'Claude Code'],
    linkLabel: 'Read the case study',
    image: {
      src: '/images/projects/eildon-park.webp',
      alt: 'A player page on epcc.org.au: photo, career figures and tabs for batting, bowling and fielding',
    },
    moreLinks: [{ label: 'Visit epcc.org.au', href: 'https://epcc.org.au' }],
    onResume: true,
    resumeBullets: [
      'Designed, built and run epcc.org.au solo with Claude Code since March 2026: 531 commits and 131 merged pull requests in its first eight months, governed by architecture decision records and a rulebook for AI-assisted development.',
      'Cleaned 36 seasons of club records (1989/90 to 2025/26) into one player-season dataset and joined it to 1,100+ Play Cricket scorecards and live data, powering self-updating records and a page for each of 800+ players.',
      'Next.js, TypeScript and Supabase (Postgres with row-level security): an invite-only admin portal, a resumable-batch email platform on Amazon SES, and an in-browser MP4 highlights editor built on WebCodecs.',
      'Made the club answerable by AI assistants with schema.org structured data, a live /llms.txt and a public, read-only MCP server.',
    ],
  }),
  pageProject('h2h-arbitrage-finder', {
    oneLiner: 'Scans live odds from 13 Australian bookmakers for guaranteed-profit markets — and shows why real edges are rare and under 1%.',
    summary:
      'Pulls live head-to-head odds from 13 Australian bookmakers via The Odds API, adjusts for exchange commission and back/lay pricing, and flags any market where the best implied probabilities sum to under 100%.',
    stack: ['R', 'REST API', 'tidyverse'],
    image: {
      src: '/images/projects/arbitrage.webp',
      alt: 'Histogram of 498 betting markets by the cost of a guaranteed $100 back: one costs under $100, the rest cost more',
    },
    linkLabel: 'Read the write-up',
    onResume: true,
  }),
  pageProject('cricket-stats-hub', {
    oneLiner: 'Ask for almost any cricket record, such as which batters averaging 50+ in Tests score fastest in Australia, from data cleaned by my own R function.',
    summary:
      'R function that extracts Cricsheet’s ball-by-ball files and cleans them into tidy batting, bowling and match tables for 40+ men’s and women’s competitions, tested by reconciling 2,363 innings to their team totals. Powers an interactive records finder covering men’s Tests back to 1877.',
    stack: ['R', 'tidyverse', 'cricketdata', 'Data cleaning'],
    image: {
      src: '/images/projects/cricket-stats-hub.webp',
      alt: 'The records finder’s answer to which batters averaging 50+ in Tests have the best strike rate in Australia: Harry Brook, then Viv Richards',
    },
    linkLabel: 'Read the write-up',
    moreLinks: [{ label: 'Find a record', href: '/projects/cricket-stats-hub/records/' }],
    onResume: true,
  }),
  pageProject('melbourne-pedestrian-counting', {
    oneLiner: 'A static dashboard I created to keep building my data visualisation skills: hourly counts from ~100 city sensors, 2010 to 2024, prepared in Python.',
    summary:
      'Python pipeline over the City of Melbourne’s hourly sensor files (~100 sensors, January 2010 to October 2024) feeding a static Power BI dashboard with 4- and 52-week rolling averages and mapped sensor locations.',
    stack: ['Python', 'Jupyter', 'Power BI'],
    image: {
      src: '/images/projects/pedestrians.webp',
      alt: 'Power BI dashboard: a map of Melbourne’s pedestrian sensors beside charts of average hourly counts by weekday and year',
    },
    linkLabel: 'Open the dashboard',
  }),
  pageProject('victorian-property-prices-dashboard', {
    oneLiner: 'A static dashboard I created to keep building my data visualisation skills: 944 Victorian property sales from late 2018, with median prices and a map.',
    summary:
      'Static Power BI dashboard of 944 Victorian property sales from late 2018: Power Query cleaning, median prices in DAX and a map of the sales.',
    stack: ['Power BI', 'DAX', 'Power Query'],
    image: {
      src: '/images/projects/property.webp',
      alt: 'Power BI dashboard: 944 properties sold at a $651K median, with a sales table and a map of Victoria',
    },
    linkLabel: 'Open the dashboard',
  }),
];

/** Skill groups, in display order. `onResume: false` would keep a group off the printed CV. */
export const skills: SkillGroup[] = [
  { label: 'Languages', items: ['SQL', 'Python', 'R', 'Cypher (Neo4j)'] },
  {
    label: 'Modelling & analysis',
    items: [
      'Regression (linear, logistic, ordinal)',
      'XGBoost',
      'SHAP',
      'Optuna',
      'Churn & retention modelling',
      'Metric design',
      'Feature engineering',
      'Model evaluation',
    ],
  },
  {
    label: 'Data engineering',
    items: ['dbt / dbt Cloud', 'Snowflake', 'Snowpark', 'Windmill', 'Fivetran', 'Make.com', 'Git'],
  },
  {
    label: 'BI & product analytics',
    items: ['Tableau', 'Power BI', 'Omni', 'Lightdash', 'Explo', 'R Shiny', 'PostHog', 'Google Analytics'],
  },
];

/** Highest qualification. */
export const education: Education = {
  degree: 'Bachelor of Applied Data Science',
  institution: 'Monash University',
  logo: '/images/logo-monash.svg',
  start: 'Feb 2021',
  end: 'Jun 2024',
  result: 'WAM 77.6 — Distinction average',
  detail:
    'Statistical and machine learning modelling, mathematical modelling, data visualisation, and communicating analysis to non-technical audiences, in R and Python.',
};
