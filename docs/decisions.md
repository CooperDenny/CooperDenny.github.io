# Decisions

The reasoning behind choices that a future change might want to undo. Before reversing one, read its context: most of these were made to fix a specific, observed problem.

Each record has the **context** (the problem), the **decision**, and its **consequences** (including the costs). Status is *Accepted* unless noted.

| # | Decision |
|---|---|
| [D01](#d01-static-export-to-github-pages) | Static export to GitHub Pages |
| [D02](#d02-project-pages-are-static-html-not-react) | Project pages are static HTML, not React |
| [D03](#d03-tailwind-preflight-is-disabled) | Tailwind preflight is disabled |
| [D04](#d04-images-are-plain-img-self-hosted-webp) | Images are plain `<img>`, self-hosted WebP |
| [D05](#d05-fonts-load-via-link-icons-are-inline-svg) | Fonts load via `<link>`; icons are inline SVG |
| [D06](#d06-the-home-page-is-designed-against-drop-off) | The home page is designed against drop-off (*first-screen list amended by D28*) |
| [D07](#d07-skills-are-text-not-logos) | Skills are text, not logos |
| [D08](#d08-no-scroll-triggered-reveal-animations) | No scroll-triggered reveal animations |
| [D09](#d09-dark-by-default-with-a-lightdark-switcher) | Dark by default, with a light/dark switcher (superseded by D25) |
| [D10](#d10-one-set-of-design-tokens-for-every-page) | One set of design tokens for every page |
| [D11](#d11-brownlow-results-are-reported-without-headline-accuracy) | Brownlow results are reported without headline accuracy |
| [D12](#d12-the-résumé-is-generated-and-fits-one-a4-page) | The résumé is generated and fits one A4 page (*superseded by D22*) |
| [D13](#d13-one-source-per-fact-across-typescript-and-python) | One source per fact, across TypeScript and Python |
| [D14](#d14-react-uses-composition-the-generator-uses-classes) | React uses composition; the generator uses classes |
| [D15](#d15-generated-project-pages-are-committed-and-checked-in-ci) | Generated project pages are committed and checked in CI |
| [D16](#d16-trailing-slashes-on-every-route) | Trailing slashes on every route |
| [D17](#d17-playhq-work-leads-the-hero-brownlow-figures-stay-on-its-card) | PlayHQ work leads the hero; Brownlow figures stay on its card |
| [D18](#d18-project-pages-follow-their-source-repositories) | Project pages follow their source repositories |
| [D19](#d19-the-link-in-bio-page-is-unlisted) | The link-in-bio page is unlisted |
| [D20](#d20-lower-signal-projects-are-listed-not-carded) | Lower-signal projects are listed, not carded |
| [D21](#d21-the-cricket-club-page-is-an-engineering-case-study) | The cricket club page is an engineering case study |
| [D22](#d22-the-résumé-is-two-pages) | The résumé is two pages |
| [D23](#d23-the-cricket-club-page-has-a-full-feature-tour) | The cricket club page has a full feature tour |
| [D24](#d24-navy-band-cyan-accent-and-archivo) | Navy band, cyan accent and Archivo (*superseded by D26*) |
| [D25](#d25-one-dark-theme) | One dark theme (*superseded by D26*) |
| [D26](#d26-test-match-day-light-theme-playhq-type-and-a-photo-hero) | "Test match day": light theme, PlayHQ type and a photo hero (*hero replaced by D29; home layout by D32*) |
| [D27](#d27-the-résumé-is-called-a-cv) | The résumé is called a CV |
| [D28](#d28-a-quieter-hero-and-shorter-sections) | A quieter hero and shorter sections |
| [D29](#d29-the-hero-is-a-profile-picture-not-match-photos) | The hero is a profile picture, not match photos |
| [D30](#d30-linkedin-is-the-main-contact) | LinkedIn is the main contact |
| [D31](#d31-the-hero-is-a-navy-band) | The hero is a navy band (*superseded by D32*) |
| [D32](#d32-the-home-page-is-a-scorebook) | The home page is a scorebook |
| [D33](#d33-the-brownlow-card-shows-only-the-3-vote-recall) | The Brownlow card shows only the 3-vote recall (*amended by D36*) |
| [D34](#d34-the-cv-is-a-real-pdf-skills-first) | The CV is a real PDF, skills first (*amends D22*) |
| [D35](#d35-link-previews-use-a-drawn-card) | Link previews use a drawn card |
| [D36](#d36-projects-show-their-evidence) | Projects show their evidence (*amends D28, D32 and D33*) |
| [D37](#d37-the-name-leads-the-hero) | The name leads the hero (*amends D28 and D29*) |
| [D38](#d38-one-green-and-a-green-ending) | One green, and a green ending (*amends D26, D32, D35 and D37*) |
| [D39](#d39-red-is-the-one-colour) | Red is the one colour (*replaces D38's green; amends D26*) |
| [D40](#d40-navy-is-the-one-colour) | Navy is the one colour, ball included (*replaces D39's red*) |
| [D41](#d41-grey-and-paper-sections-instead-of-rules) | Grey and paper sections instead of rules (*replaces D32's ruled rows and D38's ending on the name*) |
| [D42](#d42-every-project-gets-even-weight) | Every project gets even weight on the home page (*replaces D20 and D36*) |
| [D43](#d43-the-feature-tour-folds-away-and-leaves-out-the-admin-portal) | The feature tour folds away and leaves out the admin portal (*amends D23*) |
| [D44](#d44-every-project-has-one-picture-the-same-size) | Every project has one picture, the same size (*amends D42*) |
| [D45](#d45-the-case-study-is-skimmable-first) | The cricket club case study is skimmable first; the home page is 960px wide |
| [D46](#d46-small-things-that-make-it-shareable) | Link previews per project, page cross-fades, a ball you can bowl again, and `/llms.txt` |
| [D47](#d47-cricketstatshub-is-about-the-cleaning-and-datasets-live-with-their-code) | CricketStatsHub is about the cleaning, and datasets live with their code |
| [D48](#d48-the-write-ups-have-something-to-try) | The write-ups have something to try |
| [D49](#d49-power-bi-loads-when-asked-for) | Power BI loads when asked for |
| [D50](#d50-the-2026-season-a-baseline-and-the-board) | The 2026 season, a baseline and the board (*amends D18 and D48*) |
| [D51](#d51-the-board-matches-the-site-and-2026-leads) | The board matches the site, and 2026 leads (*amends D11 and D50*) |
| [D52](#d52-a-cricket-records-finder) | A cricket records finder, worked out in the browser (*adds to D47*) |

---

### D01. Static export to GitHub Pages

**Context.** The site has no dynamic content: no CMS, forms, accounts or per-request data. It's hosted free on GitHub Pages, which serves only static files.

**Decision.** `output: 'export'` in `next.config.js`; `npm run build` writes plain HTML/CSS/JS to `out/`, which GitHub Actions publishes.

**Consequences.** No server, so none of: server actions, API routes (`app/api/*`), middleware, ISR/revalidation, the `next/image` optimisation API, or `rewrites()`/`redirects()` in `next.config.js` (Next errors at build time if you set them). `next start` doesn't work; `npm run start` serves `out/` instead. If a future feature genuinely needs a server, revisit this decision rather than working around it.

### D02. Project pages are static HTML, not React

**Context.** Three write-ups are R Markdown reports: knitr output of around 2 MB, with jQuery, Bootstrap 3 and interactive DataTables embedded. They're regenerated from R whenever the analysis changes.

**Decision.** All project pages live in `public/projects/<slug>/index.html` and are served as-is. A Python generator wraps the reports in the site's chrome without modifying their bodies, and generates the three simpler pages in full ([project-pages.md](project-pages.md)).

**Consequences.** The R workflow is untouched: knit, then run the generator. Shared styles need a `cd-` class prefix to avoid Bootstrap's `.nav`, `.btn` and similar, and project pages have their own small stylesheet (`public/projects/site.css`). Rewriting the reports as React would cost a lot, gain nothing, and break on every re-knit.

### D03. Tailwind preflight is disabled

**Context.** The site's CSS is a hand-written design system with its own reset. Tailwind's preflight would reset the same properties a second time and subtly change spacing.

**Decision.** `corePlugins.preflight = false` in `tailwind.config.ts`. Tailwind utilities remain available.

**Consequences.** Existing components use semantic classes (`.card`, `.chip`, `.btn--primary`); new code should extend those rather than mix in utilities, to keep one styling vocabulary.

### D04. Images are plain `<img>`, self-hosted WebP

**Context.** `next/image` optimisation needs a server (see D01). The original site hot-linked employer logos from third-party sites, and Wikimedia rate-limited them, so logos broke silently. The hero photo was a 317 KB PNG shown at 64–260px.

**Decision.** Plain `<img>` tags (the `no-img-element` lint rule is disabled per line). Every image is self-hosted in `public/images/` as WebP, sized to at most 2× its display size. The hero uses a `<picture>` with a 5 KB mobile avatar and a 14 KB desktop portrait.

**Consequences.** Images load fast and can't break due to someone else's server. New images must be resized before committing ([how](editing-content.md#add-a-logo)). `hero-image.png` is kept for social-preview images; its 480px WebP copy, `hero-image.webp`, is the hero's profile picture (D29).

### D05. Fonts load via `<link>`; icons are inline SVG

**Context.** Font Awesome's CSS and webfonts cost about 275 KB, render-blocking, for about 15 icons. `next/font` would scope font-family names, which the hand-written CSS references by name.

**Decision.** The fonts (Archivo and JetBrains Mono since [D24](#d24-navy-band-cyan-accent-and-archivo); Inter before) load from Google Fonts via `<link>` (URL in `config/site.json`). Icons are inline SVG paths from Font Awesome Free 6.5.2 (CC BY 4.0), stored once in `content/icons.json` and used by both React and the generator.

**Consequences.** No icon font, and icons can't fail to load. Adding an icon means copying its path from the `@fortawesome/fontawesome-free` package into `icons.json`.

### D06. The home page is designed against drop-off

**Context.** Recruiters skim. On a phone (iPhone 13 viewport), the old home page was 14.5 screens long, its first screen showed only the name, and the projects started on screen 5.

**Decision.**
- The first screen holds identity, a one-sentence headline, a short pitch, the Résumé/Email/LinkedIn/GitHub actions, and **proof tiles** that link to their evidence.
- Cards show a one-sentence `oneLiner`; detail is one tap away. The Brownlow method sits in a native `<details>`.
- Whole project cards are tap targets.
- A phone-only sticky Résumé/Email bar appears between the hero and Contact.

*Amended by [D28](#d28-a-quieter-hero-and-shorter-sections): the proof tiles and the Brownlow `<details>` are gone; the first screen now holds name, headline, pitch and actions.*

**Consequences.** The page is about 9.7 screens on a phone (measured November 2026), and 408 KB versus 1.07 MB before. New content has to earn its place: no extra paragraphs in the hero, one sentence per card.

### D07. Skills are text, not logos

**Context.** The original "tech stack" was a wall of 28 logos, including Google Meet, Teams, Slack and Office. Logos can't be scanned or searched for keywords, and the collaboration tools read as padding to a data-science reviewer.

**Decision.** Grouped plain-text chips (languages, modelling, data engineering, BI, tooling); collaboration tools removed.

**Consequences.** Better for skimming and keyword search. Don't add collaboration tools back.

### D08. No scroll-triggered reveal animations

**Context.** The original site kept cards at `opacity: 0` until an IntersectionObserver fired. Fast scrolling, printing, crawlers and link previews saw blank sections. Most of the experience, every project and the education section were invisible in a full-page screenshot.

**Decision.** No content depends on JavaScript to become visible. The particle system and floating charts went too.

**Consequences.** Every page shows everything with JavaScript off. Motion is limited to small transitions, which turn off under `prefers-reduced-motion`.

### D09. Dark by default, with a light/dark switcher

**Context.** The owner prefers the dark look, but some visitors read better in light, and a switcher had existed before. A theme switcher on a server-rendered site risks a flash of the wrong theme, and React hydration mismatches.

**Decision.** Dark is the default; the choice is saved in `localStorage`. One script, `lib/theme.js`, is inlined in the `<head>` of every page (Next and generated), so the theme applies before the body renders. Toggle buttons are stateless `[data-theme-toggle]` elements: the script handles clicks by delegation, and CSS picks the icon. The light palette meets WCAG AA throughout.

**Consequences.** No flash, no hydration warnings, and identical behaviour on every page. Every new colour needs a value in both themes ([design system](design-system.md#adding-a-token)).

**History.** The site briefly went dark-only (the switcher was removed), then the switcher was restored at the owner's request. In November 2026 it went dark-only again: **superseded by [D25](#d25-one-dark-theme)**.

### D10. One set of design tokens for every page

**Context.** Home-page and project-page styles had separate copies of the palette, "kept in sync" by hand: a guaranteed future inconsistency.

**Decision.** `public/tokens.css` is the only place colours, type and spacing are defined. The Next app `@import`s it, and project pages load it via `<link>`. The browser `theme-color` is read from `--band` at build time, not repeated.

**Consequences.** Change a value once and every page follows. Project pages load one extra small stylesheet.

### D11. Brownlow results are reported without headline accuracy

**Context.** The Brownlow reports show 93.1% game-level accuracy. But about 93.5% of player-games poll zero votes, so a model that predicts zero for everyone scores about the same (the reports' own output gives p = 0.92 for accuracy beating the no-information rate). Any technical reviewer would spot an "accuracy" headline as meaningless.

**Decision.** Headline the metrics that carry information:
- season-tally correlation, r = 0.93 (2024);
- mean absolute error, 2.0 votes per player;
- 3-vote-player recall, 56% of games, from 46 players;
- the qualitative result: Cripps and Daicos called as the top two, in order.

(Since [D24](#d24-navy-band-cyan-accent-and-archivo) the home-page card shows only the 3-vote recall; the résumé and project pages keep all of these.)

A short note on the card and on the project pages explains why accuracy isn't used.

**Consequences.** The claims survive scrutiny, and the note itself signals statistical judgement. Never reintroduce accuracy as a headline.

### D12. The résumé is generated and fits one A4 page

**Status.** The one-page limit is superseded by [D22](#d22-the-résumé-is-two-pages). Generating the résumé from `content/profile.ts` still stands.

**Context.** Recruiters ask for a CV first. A separately maintained PDF would drift from the site.

**Decision.** `/resume/` renders from the same `content/profile.ts` data, with print styles for one A4 page and a "Save as PDF" button. What goes on paper is controlled by `onResume` flags.

**Consequences.** One source for the site and the CV. Adding content can push it past one page, so check after edits ([how](development.md#checking-the-résumés-page-count)).

### D13. One source per fact, across TypeScript and Python

**Context.** Names, titles, URLs, icons, colours and anchors were each defined in two or more places across the React app and the generator.

**Decision.** Facts both tools need live in JSON (`content/projects.json`, `identity.json`, `icons.json`, `config/site.json`) or in shared assets (`tokens.css`), read by both. Within TypeScript, derived values live in `content/selectors.ts` and section anchors in `content/sections.ts`. External-link behaviour is derived from the URL. The full table is in [architecture → Rule 1](architecture.md#rule-1-one-source-per-fact).

**Consequences.** Changes happen in one place. Some values that used to be inline now need a short trip to a JSON file.

### D14. React uses composition; the generator uses classes

**Context.** The codebase was refactored for SOLID, DRY and SLAP. SOLID comes from class-based design, but React's class components are a legacy API.

**Decision.** In React, apply the principles through composition: small single-purpose components, props instead of imports (dependency inversion via `app/` composition roots), narrow props, and data-driven extension. In the Python generator, use real classes: `ProjectPage` → `HandPage`/`ReportPage`, a `Transform` pipeline and a `ReportExtension` hook.

**Consequences.** Each side follows its language's idioms. There are more, smaller files; [architecture.md](architecture.md) maps them.

### D15. Generated project pages are committed and checked in CI

**Context.** Project pages are produced by a script, so a copy edit made without re-running it would ship stale pages, and nothing would notice.

**Decision.** Commit the generated HTML, so the repo is the deployed site and diffs are reviewable. CI runs `build-project-pages.py --check` before building and fails the deploy if any page differs from what the generator would produce.

**Consequences.** Stale pages can't be deployed. After editing an input, you must run the generator and commit its output.

### D16. Trailing slashes on every route

**Context.** With the default `trailingSlash: false`, Next exports `out/resume.html`, so `/resume/` 404s on GitHub Pages. Project pages are folders (`/projects/<slug>/`).

**Decision.** `trailingSlash: true`; routes export as `<route>/index.html`, and links use the trailing-slash form.

**Consequences.** `/resume` and `/resume/` both work, consistent with the project pages.

### D17. PlayHQ work leads the hero; Brownlow figures stay on its card

**Context.** The hero proof tiles used to include the Brownlow model's r = 0.93. By November 2026 the stronger evidence is production work at PlayHQ: an embedded analytics product used by 50,000+ people at 15,000+ sporting organisations, and a churn model trained, scored and explained in Snowflake (0.81 test ROC AUC on the latest, unseen season pairs, recorded for model V10 in the analytics-platform churn README). A university side project shouldn't headline over that.

**Decision.**
- Proof tiles: tenure ("2+ yrs"), the 50,000+ users figure, the three sport organisations, and the degree. The Brownlow figures (D11) stay on the featured card, its project pages and the résumé's project entry, not in the hero.
- PlayHQ highlights describe the specific systems (AnalyticsHQ ownership, the Admin Portal dashboards, the Report Builder rebuild, financial reporting, the churn model, self-serve analytics, data shares for national bodies), traceable to the GameOnSports repositories and PlayHQ's public help-centre articles on Dashboards and Reports.
- To keep `/resume/` on one A4 page with the longer PlayHQ entry, the betting arbitrage card is no longer `onResume`. It stays on the website. (*Reversed by [D22](#d22-the-résumé-is-two-pages): with two pages it is back on the résumé.*)

**Consequences.** Tile text isn't computed, so update "2+ yrs" and the user count by hand as they change. If the served churn model is re-evaluated, update the 0.81 figure in `content/profile.ts` to match.

### D18. Project pages follow their source repositories

**Context.** By November 2026 several projects had moved on from what their pages described: the Brownlow model had a third tested season (2025), the cricket club stats page had grown into the full club website at epcc.org.au, CricketStatsHub had become an R library with a BBL dashboard, and the pedestrian notebook's date range was fixed at January 2010 to October 2024.

**Decision.**
- Each page's copy is checked against its repository (CooperDenny/AFLBrownlowPredictor, EPCC-Website, MelbournePedestrianCountingSystem, CricketStatsHub, AussieArbFinder), and figures come from the repo or the live site.
- 2025 gets its own report page (`afl-brownlow-2025`), linked from the one Brownlow card (D11 still applies). Its 44 MB dataset is linked on GitHub rather than copied here. The 2026 folder is a pre-count prediction with no results yet, so it has no page.
- The 2025 page leads with its strongest honest result (best 3-vote hit rate of the three seasons, top pick runner-up) and still reports the missed winner in the outcome.
- Cricket club screenshots are taken from the live site (the player page shown is Cooper's own) and stored as WebP at 1600px wide.

**Consequences.** Live-site figures drift as games are played. For the cricket club page this is handled by writing them so they can't go stale ([D21](#d21-the-cricket-club-page-is-an-engineering-case-study)); screenshots are snapshots and only need re-shooting if the site's design changes a lot. When a new Brownlow season is tested, add a page and a card link rather than a new card.

### D19. The link-in-bio page is unlisted

**Context.** Cooper wanted one URL for his Instagram bio that lists all his socials, including personal ones (Instagram, Facebook) that don't belong in front of recruiters on the portfolio or résumé.

**Decision.**
- `/links/` is a separate, chromeless page (`app/links/page.tsx`). The home page and résumé moved into the `app/(site)/` route group, whose layout owns the nav, footer and sticky bar, so `/links/` can render without them. URLs are unchanged.
- It is unlisted, not secret: nothing on the site links to it, `app/sitemap.ts` leaves it out, and it sets `robots: noindex, nofollow` with no canonical. It is **not** disallowed in `robots.txt`, because that would publish the path and stop crawlers from reading the `noindex`.
- Instagram, Facebook and the mobile number live in `profile.contact` like every other channel, but only `linkInBioChannels()` uses them; `contactChannels()` (hero, contact section, résumé, JSON-LD `sameAs`) stays professional.

**Consequences.** Anyone with the URL can open it, and Instagram shows it publicly in the bio, so it must hold nothing private. That includes the mobile number: putting it there was Cooper's call, and it is exposed to scrapers as a `https://wa.me/…` WhatsApp link (changed from a `tel:` link so people can message or call via WhatsApp; the number itself is not shown on the page). It still ships the shared Next.js runtime (about 87 kB of JS), but the HTML is prerendered and readable before any script runs.

### D20. Lower-signal projects are listed, not carded

*Superseded by [D42](#d42-every-project-gets-even-weight).*

**Context.** The home grid gave the Melbourne pedestrian and Victorian property Power BI dashboards the same weight as the stronger projects. Next to a Data Scientist role and a production churn model, they pulled the portfolio toward "BI analyst". Readers judge a portfolio partly by its weakest visible item.

**Decision.**
- Both moved from `projects` (cards) to `earlierProjects` in `content/profile.ts`: a `ProjectList` rendered by `components/home/ProjectLinkList.tsx` as a compact "Earlier work" list under the grid, with a title link and the one-liner for each.
- Their pages are unchanged and stay in `content/projects.json`, so they keep their place in the "Next project" chain, the "All projects" link and the sitemap. Nothing is unlinked or hidden.
- The list is always visible (no `<details>` or JavaScript toggle; see [D08](#d08-no-scroll-triggered-reveal-animations)).

**Consequences.** The grid holds three cards, which fills one row at desktop width. To promote or demote a project, move its `pageProject(...)` entry between `projects` and `earlierProjects`. Neither dashboard was on the résumé, so the résumé doesn't change.

### D21. The cricket club page is an engineering case study

**Context.** By November 2026 epcc.org.au had grown from a stats site into the club's platform: 531 commits and 131 merged pull requests in eight months, an admin portal, an SES email platform, an in-browser video editor, a clubroom TV, an MCP server, and eleven architecture decision records. The page still described a stats site, which undersold the largest and most current piece of work in the portfolio, and told a recruiter nothing about how Cooper designs, decides and iterates.

**Decision.**
- The page is a case study: the brief, a tour, a system map, the data model, six decisions taken from the club repo's ADRs (each with *why* and *cost*), three hard problems, the Claude Code workflow, and an iteration timeline with a commits-by-month chart. Its card moves to the front of the home grid.
- Every figure traces to the club repo or the live site: commit and PR counts and the monthly series from `git log` on `main`; pages, tables, policies, ADRs and docs from the repo tree; players, runs, wickets and seasons from the live `/stats` page; the MCP tool count from a `tools/list` call to `/api/mcp`. Claude Code's share is stated plainly (277 of 531 commits written by Claude Code sessions), because hiding it would be the kind of claim D11 forbids.
- Charts are generated from data in `content.py` by the generator's `Renderer.bar_chart()`, as an HTML list with every value printed: no JavaScript, no SVG to keep legible at 320px, and the values are readable without the bars. Only single-series bar charts are supported; anything more complex should be a screenshot of the real thing.
- New screenshots (clubroom TV slides, three phone views) are taken from the live site and stored as WebP at 1600px wide, per D18.

**Consequences.** Cooper does not want to maintain this page, so **every figure on it must stay true without edits**:
- Growing counts (players, scorecards, runs, wickets, docs) are written as minimums (`800+`, `1,100+`), never exact live values.
- Build figures (commits, pull requests, pages, tables, ADRs, weeks shipped, Claude Code's share) are tied to a period: "in its first eight months" or "by November 2026". The glance note says so.
- Nothing names in-flight work (an open pull request, "this season"), and the timeline's last entry describes the ongoing practice, not a dated item.
- Figures are not fetched at build time: that would add a deploy dependency on the club site or its private repo, and break D15's committed-and-checked pages.

When editing the page, keep to these rules; then it needs no routine refresh. Screenshots are snapshots and stay valid until the club site's design changes a lot.

### D22. The résumé is two pages

**Context.** D12 held `/resume/` to one A4 page. By November 2026 that limit was costing more than it saved: the arbitrage project had been dropped to make room (D17), the cricket club platform (the largest current project, D21) couldn't be added even as a one-line entry, and the print type had been squeezed to 9pt. Cooper prefers a two-page résumé.

**Decision.**
- `/resume/` prints on at most two A4 pages. Page one carries the header, summary, experience and the featured Brownlow project; the remaining projects, education and skills follow.
- Print type goes from 9pt to 10pt, with looser spacing, since the squeeze existed only to fit one page.
- Résumé items keep `break-inside: avoid`, and section headings get `break-after: avoid`, so no entry or heading is split from its content across the break.
- The cricket club platform, the arbitrage finder and CricketStatsHub are all `onResume`. A big project can give the résumé several bullets through `resumeBullets` instead of its one-sentence `summary`. The club platform's bullets follow D21's rule: minimums and dated figures only, so they never need refreshing.

**Consequences.** There's room to add content again, but the limit is now two pages, and page one should still lead with the strongest material. Check the page count and where the break falls after résumé edits ([how](development.md#checking-the-résumés-page-count)). Some screeners read only page one, which is why experience and the featured project stay there.

### D23. The cricket club page has a full feature tour

*Amended by [D43](#d43-the-feature-tour-folds-away-and-leaves-out-the-admin-portal): no admin screenshots, and each gallery is a drop-down.*

**Context.** The cricket club case study showed six screenshots. Cooper wanted every feature of epcc.org.au shown, including the admin portal, which is behind an invite-only login, and the emails, which only exist in inboxes.

**Decision.**
- A **Feature tour** section ends the page: 120 screenshots in eight galleries (homepage, fixtures and match centre, stats and player pages, club pages, phone views, clubroom TV, admin portal, emails). It comes last, with its own jump link, so the case study still reads first.
- Galleries are data in `content.py`, rendered by the generator like charts. Each grid image is a thumbnail sized to D04's 2× rule that links to a full-size copy. The generator reads each thumbnail's real size for `width` and `height`, and refuses one that's missing or too wide.
- Every image lazy-loads; a first visit fetches only the few above the fold. The thumbnails total about 2.7 MB, and the full-size copies about 6.7 MB, fetched only when clicked.
- **Public pages** were captured from the live site. **The admin portal** was captured from a local copy of the club repo, with two lines temporarily changed so the auth check accepts a demo admin when Supabase isn't configured. Those changes were reverted and never committed. With no database the portal shows empty lists, so no member's details appear; the highlights screens use public Play Cricket data. Headless Chromium can't decode the clips' H.264 video, so the editor is shown on its branded intro cards and cropped above the clip thumbnails. **Emails** are the club repo's `scripts/preview-email.ts` output, with its sample content.
- Captions describe each screen and carry no live figures, per D21.

**Consequences.** The screenshots are a November 2026 snapshot. They stay accurate as a record and need re-taking only if the club site's design changes a lot. The repository grows by about 9 MB of images.

### D24. Navy band, cyan accent and Archivo

*Superseded by [D26](#d26-test-match-day-light-theme-playhq-type-and-a-photo-hero).* The Brownlow-card rule below (3-vote recall only) still stands.

**Context.** By November 2026 the site used Tailwind's stock slate background, its `cyan-400`, Inter, cyan mono uppercase labels over every heading, 14px rounded cards and a radial glow: the default look of generated portfolios. The brief was to keep the navy-and-cyan feel but make it personal, taking cues from PlayHQ's products (an indigo header band over the page, bold sans type, data shown as tables and scores) without copying its brand: no PlayHQ colours, fonts, logo or code.

**Decision.**
- **Colour:** the existing palette stays: navy page `#0b1120`, cyan accent `#22d3ee`. The nav and hero are a band in the raised navy `#131c31` (the card surface), so the hero's curved edge shows against the page. Every pair meets AA ([contrast table](design-system.md#contrast)).
- **Type:** Archivo for everything, expanded (125% width, weight 800) for `h1`, `h2`, the brand and big numbers. Mono is kept for code only. Barlow, PlayHQ's font, was tried and rejected so the site doesn't read as PlayHQ-branded.
- **Hero:** the band has a curved bottom edge and faint lines of a footy oval and centre square. The proof stats are a ruled strip inside it, led by the 50,000+ figure in cyan, so the first phone screen still meets D06.
- **Brownlow card:** shows only the 3-vote recall (56%, with a bar), described in plain words. r = 0.93 and MAE 2.0 read as confusing without context on a skim; they stay on the résumé, in the card's method panel and on the project pages ([D11](#d11-brownlow-results-are-reported-without-headline-accuracy)).
- **Rejected:** a new palette (a petrol `#0b3c49` band with cyan `#3dd3d6` was built and dropped: the owner preferred the existing navy and cyan), sports slang for status (LIVE/FINAL tags, "Now playing"), a stats table in the hero, and condensed uppercase "scoreboard" type.

**Consequences.** The band is `--band-*` tokens; anything placed on it must use them, not `--accent`. Project pages match: their header is the same navy band with a curved bottom (full-bleed on the knitr reports too, via `report.css`), their labels are Archivo, and mono is kept for inline code only. The browser `theme-color` is `--band`, so the address bar runs into the nav. The résumé still prints on two pages with Archivo.

### D25. One dark theme

*Superseded by [D26](#d26-test-match-day-light-theme-playhq-type-and-a-photo-hero): still one theme, now light.*

**Context.** After the redesign (D24) the band, nav and hero were the same in both themes, so the light theme only changed the page below the hero. Keeping it meant every colour needed two AA-checked values, every page inlined a theme script, and both navs carried a toggle. The owner said one mode is fine.

**Decision.** The site has one theme, dark. The light token block, `lib/theme.js`, `lib/themeScript.ts`, `ThemeToggle.tsx`, the generator's theme script and toggle, and the sun/moon icons are gone. `:root` keeps `color-scheme: dark`, and `theme-color` stays `--band`.

**Consequences.** Every page has no script in `<head>` and one fewer button in the nav (and on `/links/`). New colours need one value. A visitor's old saved `theme` key in `localStorage` is now ignored. Bringing a light mode back means reversing this record and re-doing D09's no-flash script.

### D26. "Test match day": light theme, PlayHQ type and a photo hero

**Context.** Cooper asked for a more creative, original site with a hero that moves (like the EPCC site's) and grabs a recruiter's attention. The navy-and-cyan dark theme (D24, D25) still read as a generated portfolio: Cooper called it "very Claude-y" twice. Iterated in a design-system artifact in November 2026, the brief settled on: light, cricket-flavoured, navy instead of red, Cooper's own match photos behind his name, and PlayHQ's fonts.

**Decision.**
- **Theme:** one light theme, "Test match day": flannel-white pages (`#fbfcfa`), turf-ink text (`#0f1f17`), a navy accent (`#16305c`). Red (`#b3122b`) is reserved for the leather ball and the footy. Every text pair meets AA ([contrast](design-system.md#contrast)). Still one theme, so D25's reasoning (no theme script, one value per colour) carries over.
- **Type:** Barlow for text and Barlow Condensed (upper case, 800–900) for display: the family PlayHQ's participant portal uses (found in its `@playhq/components` theme). IBM Plex Mono for labels and data. This reverses D24's rejection of Barlow: Cooper works at PlayHQ and wanted the connection. PlayHQ's licensed display face (Athletics) is not copied or used. Fonts still load via `<link>` (D05).
- **Hero:** a photo masthead of Cooper bowling and batting, crossfading, with a tracking overlay (brackets and a tag on Cooper only, never another player, plus a ball reticle), then the copy and a live chart console (pitch map, wagon wheel, AFL disposal heatmap; simulated, labelled illustrative). One pause button stops it all. Everything renders without JavaScript and nothing is hidden until scripts run (D08). The phone masthead is 214px so the first screen still holds name, headline, pitch, actions and proof (D06).
- **Details:** the delivery underline on the name and project titles, the seam on card hover, the crease under section headings, ball bullets. No sports slang for status (LIVE/FINAL tags stay rejected, per D24).
- **Kept from D24:** the `--band-*` tokens, the proof strip led by 50,000+, and the Brownlow card showing only the 56% 3-vote recall (D11).

**Consequences.** The repository gains four hero WebPs (about 450 KB in all; phones load the 1000px copies, 46–84 KB) and a small canvas engine in `lib/charts/` (`HeroMast` and `ChartConsole` are client components). Adding or changing a photo means hand-placing its overlay coordinates, and only Cooper may be tagged ([how](editing-content.md#the-hero-photos-and-charts)). `hero-image.webp` (the old desktop portrait) is gone; `hero-image.png` stays for Open Graph and JSON-LD. Project pages follow: a light header with mowing stripes and a display title.

*Partly reversed by [D28](#d28-a-quieter-hero-and-shorter-sections): the chart console, the HUD frame counter, the proof strip and the core-stack line are gone. The photo masthead itself is replaced by a profile picture in [D29](#d29-the-hero-is-a-profile-picture-not-match-photos); the theme, type and details stand.*

### D27. The résumé is called a CV

**Context.** Cooper prefers "CV", the usual word in Australia.

**Decision.** Every visitor-facing label says CV ("CV", "View CV"), the route is `/cv/` (`CV_HREF` in `content/sections.ts`), and `public/resume/index.html` redirects the old `/resume/` URL to `/cv/` with a meta refresh (no server redirects on GitHub Pages, per D01). Internal names stay as they were: `onResume`, `resumeBullets`, `resumeSummary`, `resumeProjects()`, `components/resume/` and the `.resume` CSS classes. Renaming them would touch every content entry for no visible change.

**Consequences.** Old links and bookmarks keep working. Code says "resume" where the page says "CV"; the comments note it. D12 and D22 keep their original titles as history; D22's two-page rule applies to `/cv/`.

### D28. A quieter hero and shorter sections

**Context.** Once the "Test match day" design (D26) was on the real site, Cooper asked to strip it back: remove the pitch map, wagon wheel and disposal map, the "Tracking · FRM" HUD on the photos, and the headline stats under the hero, fix the cricket ball beside his name (a CSS gradient with a dotted slit that sat over the "Y"), and cut anything too detailed or long, or that didn't need a heading.

**Decision.**
- **Hero:** the photos, the tracking overlay on Cooper and the pause button stay. The chart console (`ChartConsole`, the `lib/charts/` engine and its turf, pitch and SQL tokens), the HUD, the proof tiles and the core-stack line are removed, and so is `lib/motion/heroPause.ts`: `HeroMast` keeps its own paused state. The first phone screen holds name, headline, pitch and actions (amending D06).
- **Ball:** an SVG ball (`components/ui/CricketBall.tsx`) with a radial leather gradient and a curved, stitched seam (`--ball-seam`), resting just past the end of the delivery underline instead of on top of the last letter.
- **Headings:** each section has one heading. The mono label above it (`.eyebrow`) and the small category line above each project card (`kicker`) are gone, and so is the Projects intro line. The nav still uses each section's `label`.
- **Length:** the home page shows each job's first three highlights (`homeHighlights()`); the CV still lists every one, so PlayHQ's bullets are ordered strongest first, with the churn model second. The Brownlow card drops its "Method, iteration & evaluation" disclosure: the method is on the season write-ups, and the card keeps its one 56% 3-vote figure, its caption and links to every season (D11). The Tooling skills group (Jupyter, VS Code, Jira, Confluence, Excel), already off the CV, is removed.

**Consequences.** The home page loads no canvas code and is shorter on every screen. Nothing was reworded or invented: content was only removed or reordered, and the CV's text is unchanged (still two pages, D22). The Brownlow question, approach and accuracy note no longer live in `profile.ts`; the write-ups under `public/projects/afl-brownlow-*` are their home.

### D29. The hero is a profile picture, not match photos

**Context.** With the hero stripped back (D28), Cooper asked to "scrap the cricket hero at the top and just have my profile picture". Of the two photos in the repository he chose the heart-sunglasses one (`hero-image.png`), which already fronts link previews and `/links/`, over the jumper headshot (`profile-photo.jpg`).

**Decision.**
- The hero is Cooper's round profile picture with the copy on the white band, and it is **compact**: Cooper asked for it to take far less vertical space. On phones the photo sits beside the role and location tags (72px, 88px from 600px) and the name is one line; on desktop the photo is 240px beside the copy and the name one line at 5.5rem. The hero is about 465px tall on a 390px phone and 445px on desktop (from about 680 and 720), so Experience starts on the first screen. Desktop uses `hero-image.webp`, the 480px WebP the pre-D26 site used, restored from history; phones get the 160px `hero-avatar.webp` through `srcset`, so the 2× rule of D04 holds at every size.
- The photo masthead goes: `HeroMast` (crossfade, drift, tracking overlay), the four match WebPs (about 450 KB), `heroShots`, `HeroShot`, `trackOverlay()`, the `--on-photo` and `--scrim` tokens, the pause and play icons and `lib/motion/reducedMotion.ts`.
- The name keeps its delivery underline, now navy (`--band-accent`) with the SVG ball (D28) resting past it. The role and location tags become a navy pill and an outlined pill.
- No pause button: the hero's only motion is CSS that plays once in under two seconds, below WCAG 2.2.2's five-second threshold. The CLAUDE.md rule is updated to match.

**Consequences.** The home page ships no hero JavaScript (`Hero` is a server component) and about 450 KB less imagery. The "only ever tag Cooper" rule has nothing to apply to now; it comes back with any photo overlay. `profile-photo.jpg` stays in `public/images/` unused. *Cooper has since turned that photo down ([D37](#d37-the-name-leads-the-hero)).*

### D30. LinkedIn is the main contact

**Context.** Cooper: LinkedIn is the fastest way to reach him. The site led with email everywhere: the hero's labelled button, the phone's sticky bar, Contact's primary "Email me" and its intro line.

**Decision.** LinkedIn takes email's place as the labelled action: "LinkedIn" in the hero (CV stays primary) and in the sticky phone bar, "Message me on LinkedIn" as Contact's primary button, and Contact's intro says LinkedIn is the fastest way to reach him. Email stays one tap away: an icon button in the hero, and listed in Contact, on the CV and in JSON-LD. `contactChannels()` keeps its order (email first) for the CV header and the contact list.

**Consequences.** The main contact action now opens LinkedIn in a new tab instead of a mail client. If Cooper's preference changes, the switch is in `Hero.tsx`, `Contact.tsx`, `MobileCta.tsx` and the Contact intro in `content/sections.ts`.

### D31. The hero is a navy band

*Superseded by [D32](#d32-the-home-page-is-a-scorebook): the hero is paper again.*

**Context.** With the compact profile-picture hero (D29) on the same white as the page, Cooper suggested a darker background for contrast. The all-dark navy theme of D24 and D25 had been rejected as "very Claude-y", so the darkness is kept to the hero.

**Decision.**
- The hero sits on deep navy (`--hero`, `#0f2142`), with a soft light behind the photo. The nav, the mobile menu and everything below stay on the light theme; there is still one theme and no theme script (D26).
- The hero gets its own `--hero-*` tokens rather than a dark `--band`, because `--band` also sets the nav, the mobile menu sheet, `theme-color` and every project-page header.
- Inverted for the band: white name, headline and delivery rule; `--hero-muted` pitch; a white role tag and an outlined location tag; a white CV button with navy text; outlined white LinkedIn, Email and GitHub buttons; a white ring round the photo; white focus outlines. Every text pair is at least 10:1, and outlines are about 5:1.
- The red ball stays red: still the only red on the site.

**Consequences.** The top of the page now has a clear edge, and the photo and name stand out. Anything added to the hero must use `--hero-*` tokens; the CLAUDE.md rule says so. Project pages are unchanged (their headers read `--band`).

### D32. The home page is a scorebook

*The ruled rows and the ban on alternating bands are superseded by [D41](#d41-grey-and-paper-sections-instead-of-rules). No cards, chips or glows still stands.*

**Context.** Cooper felt the navy hero (D31) "looks a bit off" and asked for the site to look less like generated AI work. A critique of the home page (November 2026) found the usual tells: a card around every entry, about 45 chips, monospace labels used as decoration, a pulsing role pill, stock headings ("Where I’ve worked", "Let’s talk"), a big-number metric strip in the Brownlow card, and decoration standing in for structure (the photo glow, the crease ticks, alternating section bands, a glass nav). Cooper accepted every recommendation and chose the "scorebook" direction.

**Decision.** The home page is drawn like a cricket scorebook: ink on paper, structure from ruled lines, figures in columns.
- **No boxes.** Jobs, projects, education, skills and contact are rows split by hairlines (`--rule`); each section opens on a 2px ink rule (`--rule-heavy`) and a plain heading. On desktop every row has the same 14rem left column (dates, or the skill group) so figures line up down the page. No cards, shadows, glows, alternating bands or glass: the nav and phone bar are solid paper.
- **The hero** is paper again, in `--band-*` tokens, closed by a double ink rule. The role pill and live dot became a plain line ("Data Scientist at PlayHQ", location under it). The `--hero-*` tokens are gone. The profile picture (D29), the one-line name with the red ball (D28) and LinkedIn first (D30) stay.
- **Plain headings:** Experience, Projects, Skills, Education, Contact.
- **No chips.** Tools are one plain "Tools" line under each job and project; skills are one comma-separated line per group.
- **Monospace only for figures** (dates and results, `.figure`, with tabular numerals). Labels are Barlow.
- **Only the Brownlow model gets a featured treatment:** its claim and write-up links beside a small results table: 56% 3-vote recall first, then r = 0.93 and MAE 2.0, each with a plain label, and a caption saying they were scored on the unseen 2024 season. The meter bar is gone. With a label on every row, r and MAE no longer need hiding, which amends D24's one-figure card. Accuracy is still never shown (D11). *Amended by [D33](#d33-the-brownlow-card-shows-only-the-3-vote-recall): the table now shows only the 56%.*
- **X leaves the professional set** (`contactChannels()`): it's not on the home page, the CV or the JSON-LD any more, only on `/links/`.
- Buttons are square-cornered (`--radius-sm`), not pills.

**Consequences.** The page reads as one system, made of rules, columns and type, and says less about itself. Anything new on the home page should be a ruled row, not a box. Barlow, Barlow Condensed and IBM Plex Mono stay (the PlayHQ connection, D26).

**Project pages follow suit.** The seven write-ups use the same world: a paper header closed by a double ink rule, with no kicker (the `kicker` field is gone) and a plain tools line instead of chips; "At a glance" as ruled rows with its figures in a results table; a ruled jump-link index; ink rules opening every article and report section; ruled entries instead of cards for the ADRs and hard problems; a ruled timeline; a next-project row instead of a card; report tables between ink rules; a solid nav with no blur. The stray `color-scheme: dark` meta tag is now `light`. The `--mow`, `--nav-bg` and `--radius-pill` tokens are gone.

### D33. The Brownlow card shows only the 3-vote recall

**Context.** With all three figures in the home-page results table (D32), Cooper asked (November 2026) to drop r = 0.93 and MAE 2.0 from it and keep just the 56%.

**Decision.** The results table lists only metrics marked `onCard` (`resultRows()`), which is the 56% 3-vote recall alone, with its caption about the unseen 2024 season. r = 0.93 and MAE 2.0 stay in `profile.ts` for the CV and on the project pages. This amends D32's three-row table and returns to D24's one-figure card. Accuracy is still never shown (D11).

**Consequences.** To show another figure on the home page, mark it `onCard`.

### D34. The CV is a real PDF, skills first

**Context.** "Save as PDF" on `/cv/` opened the browser's print dialog. That is awkward on a phone, gives a different file in every browser, and leaves a recruiter without something to forward or upload to an applicant-tracking system. The CV also ended with its skills on page two, left out each job's one-line context (including the Paris 2024 medals), and its project titles weren't links.

**Decision.**
- `npm run build` ends by printing the exported `/cv/` page with headless Chrome to `/cv/Cooper-Denny-CV.pdf`, and the button is a plain **Download PDF** link. `PrintButton` is gone; printing from the browser still works.
- The PDF is built, not committed, so it always matches the page. The build fails if it's over two pages (D22), if the fonts didn't load, or if it contains a local address.
- Order: summary, **skills**, experience, projects, education. Some screeners read only page one, so it now holds the keywords and every job; projects start page two. This amends D22, which kept the Brownlow project on page one.
- Each job shows its `summary` line, and project titles link to their write-ups with absolute URLs, so they work from the file.

**Consequences.** Building needs Chrome (preinstalled on GitHub's `ubuntu-latest` runners) and Google Fonts. Without Chrome the step is skipped locally with a warning, but fails in CI. The dev server has no PDF.

### D35. Link previews use a drawn card

**Context.** LinkedIn is the main contact channel (D30), but sharing any page showed the bare 576px square photo, with no name or role in the image. The favicon was still a cyan-to-indigo gradient that matched nothing else on the site.

**Decision.** `scripts/build-share-assets.mjs` draws a 1200 × 630 card in the scorebook style (role, name, ball, photo) from `identity.json`, `tokens.css` and the hero photo. Every page uses it as `og:image`. The favicon and home-screen icon were the cricket ball until [D38](#d38-one-green-and-a-green-ending). The images are committed, because they rarely change.

**Consequences.** Re-run the script after changing the name, role, employer, photo, tokens or favicon.

### D36. Projects show their evidence

*Superseded by [D42](#d42-every-project-gets-even-weight).*

**Context.** Cooper asked (December 2026) to keep improving the site, redesign included. A review of the full page found it asked readers to take the work on trust: the flagship model was one figure beside an empty column, the club platform was two lines of text, and every experience bullet had the same visual weight. The charts D28 removed were decoration; there was no real data anywhere on a data scientist's home page.

**Decision.** The rule for a major project is **claim on the left, evidence on the right** (`FeaturedEntry`).
- **Brownlow:** the model's top eight for 2023, 2024 or 2025 against the votes each player polled, misses included (`SeasonLeaderboard`). A hollow ring is the model, a solid dot the real count, and both figures are printed beside them. It opens on 2024, the season the claim is about. Each season's hit rate sits in the caption, in plain words. r and MAE stay off the home page (D33), and accuracy is never shown (D11). It is still one entry covering every season.
- **The data comes from the published reports.** `scripts/extract-brownlow-results.py` copies it into `content/brownlow-results.json`; CI fails if the two differ.
- **The season switch is radio buttons and CSS**, so it needs no JavaScript and works with the arrow keys.
- **The club platform** gets a full entry with a screenshot, because it has a `shot`. Projects without one stay as ruled rows, so D32's "only Brownlow is featured" no longer holds.
- **Experience bullets** mark the result worth noticing with `**…**`, on the home page and the CV. At most one per bullet; bold everywhere is bold nowhere.

**Consequences.** Projects takes more height, and earns it. Adding a season means adding it to the script and to `leaderboard.seasons`, plus one more `:nth-of-type` line in `globals.css`. The screenshot is a November 2026 snapshot.

### D37. The name leads the hero

**Context.** Cooper asked for thoughts on the look (December 2026). The scorebook held up, but the hero was the plainest part of the page: the name, its most distinctive element, was one modest line.

**Decision.**
- The name is stacked on two lines at 10rem on desktop, 7rem on tablets and about 17.5vw on phones, with the delivery underline and ball scaled to match.
- The photo is larger (288px, 176px and 104px) and sits beside the name at every width. It stays round, and stays the one Cooper chose (D29). A rectangular portrait using `profile-photo.jpg` was mocked up, and Cooper turned that photo down: **don't use it**.
- `hero-image.webp` is now 576px, the full size of its source, which is exactly 2× the desktop size (D04). A bigger photo would need a bigger original.
- The ball is redrawn: a tilted seam with two rows of stitches on a darker band, and shading that covers the stitches too. The old one was an upright line with dots, and the small balls were plain red circles. `public/images/ball.svg` is the same drawing, and the nav, project pages and link-preview card all use that file, so every ball on the site matches. Changing the ball means changing both `CricketBall.tsx` and `ball.svg`, then re-running `build-share-assets.mjs`.

**Consequences.** The hero is taller than D29's: about 500px on a 390px phone and 690px on desktop. The buttons still sit on the first phone screen (D06), and the Experience heading shows at 1280 × 860.

### D38. One green, and a green ending

*The ending on the name is superseded by [D41](#d41-grey-and-paper-sections-instead-of-rules), and the leaderboard went with [D42](#d42-every-project-gets-even-weight).*

**Context.** Cooper asked what could be better about the theme (December 2026), then asked for all four suggestions: a stronger end to the page, Barlow instead of mono for dates and results, and two small motions. With the green ending in place beside navy buttons and a red ball, Cooper disliked having three colours.

**Decision.**
- **Navy is gone.** The accent is outfield green (`--accent`, `#145034`): the ground a red ball is played on, and in step with the ink, which was already a green-black. The site is ink, paper, one green and the ball.
- **The page closes on that green.** Contact and the footer form one solid block, ending on the name at full width. `.contact` and `.footer` remap the page tokens to `--turf-*`, so nothing inside needs a dark variant. It is the only coloured block on the site; D32's ban on alternating bands stands.
- **No mono for figures.** Dates and results use Barlow's tabular numerals, which line up just as well. IBM Plex Mono is for code on project pages only.
- **Two motions, both a response to the reader.** The leaderboard's dots slide when the season changes, and a line draws under project links on hover. Both are CSS. Every row carries each season's positions, and all seasons share one grid cell, so hidden seasons keep moving and the visible one arrives from the right place.
- **The favicon is CD on the green**, not the ball, because it reads better at 16px. The ball moved to `public/images/ball.svg`.

**Consequences.** Red never sits on green: they are close in lightness (1.4:1). A fourth season needs another set of `:nth-of-type` rules, now including the `--model-4` group. The green is copied into `favicon.svg`, which can't read tokens.

### D39. Red is the one colour

**Context.** After seeing D38's green, Cooper asked for red everywhere instead. The ball had been the only red since D26, always beside a second colour (navy, then green).

**Decision.** The ball's leather red (`#b3122b`) is the accent: links, buttons, the leaderboard, the closing block, the favicon and the link-preview card. `--ball` now points at `--accent`. The ink, greys and paper lost their green tint, so nothing green is left. The closing block's tokens are `--close-*`. The rest of D38 (the solid ending, Barlow figures, the two motions, CD as the favicon) stands.

**Consequences.** "Red is only ever the ball" no longer holds. The new rule is one accent: never add a second colour, and don't use red to mean an error or a loss. The red is copied into `favicon.svg` and `images/ball.svg`.

### D40. Navy is the one colour

**Context.** After previewing D39's red across the site, Cooper asked for navy instead, including the cricket ball.

**Decision.** `--accent` is navy (`#16305c`) again, but this time as the only colour: links, buttons, the leaderboard, the closing block, the favicon, the link-preview card and the ball. The ball keeps its shading and stitches in navy (`--ball-shine`, `--ball-shade`). Cooper had disliked navy, green and red together (D38), so nothing red or green comes back beside it. The neutral ink and greys from D39 stay.

**Consequences.** One accent is still the rule. The navy is copied into `favicon.svg` and `images/ball.svg`. The only other colours on the page are inside logos, photos and screenshots.

### D41. Grey and paper sections instead of rules

**Context.** Cooper found the site had too many horizontal lines. The worst was the hero's double rule landing directly on Experience's ink rule, with a hairline between every entry after that. The closing block, which ended on the name at full width, was also far too big.

**Decision.**
- Sections alternate grey (`--bg-alt`) and paper, edge to edge. That is the only separator: the hero's double rule, the section rules and the hairlines between entries are gone. This reverses D32's ban on alternating bands.
- Lines stay where they help read figures across a row: results tables and report tables.
- Contact and the footer are still one navy block, but short: heading and buttons beside the channels, and no full-width name.
- Project pages match: a grey header band, a grey "Next project" block, and no rules over headings.

**Consequences.** Order carries the pattern: `:nth-of-type(odd)` picks the grey sections, so adding one flips those after it. Contact is excluded from the rule because it is navy. Text on grey must meet AA against `--bg-alt` as well as paper.

### D42. Every project gets even weight

**Context.** The Brownlow model took most of the Projects section, with an interactive leaderboard, and the club platform had a large screenshot. Cooper wanted every project to weigh the same.

**Decision.** One grid, one entry component: title, one sentence, tools, links. The Brownlow model is still a single entry linking to every season, and comes first only by order. "Earlier work" is merged into the same list. There is no separate Projects page: with six projects it would repeat the home page and add a click. The leaderboard, its generated results file, the script that made it and its CI check are deleted; git history has them.

**Consequences.** [D44](#d44-every-project-has-one-picture-the-same-size) later gave each project one picture. The CV is unaffected: it still leads with the Brownlow model and its metrics.

### D43. The feature tour folds away and leaves out the admin portal

**Context.** epcc.org.au was redesigned after the November 2026 screenshots and gained pages for seasons, rivals, grounds, records and a quiz. The tour was also the longest part of the page by far. Cooper asked for new images, no admin screens, and a way to condense it.

**Decision.**
- Every screenshot was retaken from the live site in January 2027, with a new "Seasons, rivals and records" gallery: 124 in eight galleries. Two sets left the tour: TV slides that don't run in the holiday break, and everything from the admin portal, including its two admin-only emails. The case study still describes the portal in words.
- Each gallery is a native `<details>`, closed by default, labelled with its screenshot count. It needs no JavaScript, and a closed gallery's images are never downloaded.

**Consequences.** Visitors see the five large images under "What's on it" and open what interests them. The old admin screenshots remain in git history.

### D44. Every project has one picture, the same size

**Context.** With D42's even weight, Projects was six blocks of text and nothing to look at.

**Decision.** Each project opens on one 16:9 picture of the real thing. The club platform and the two Power BI dashboards are screenshots. The Brownlow and arbitrage pictures are charts that `scripts/build-project-images.mjs` draws from the published reports, so they can't disagree with them. CricketStatsHub is a function with no screen of its own, so its picture is a sketch of what goes in and comes out.

Pictures show from 600px, where the grid has two columns. Phones get none: at that width the charts can't be read, and six pictures took 3.5 screens where the text alone takes under two.

**Consequences.** A new project needs a picture before it can be listed (`image` is required). The drawn ones need re-running after a re-knit. Dashboard screenshots bring their own colours, which D40 allows.

### D45. The case study is skimmable first

**Context.** On desktop the home page's text stopped well short of the right edge, and the cricket club case study was too long for most recruiters to finish.

**Decision.**
- `--container` is 960px, down from 1120px, so the 14rem date column plus a comfortable line of text fills the page.
- The case study's decisions, hard problems and timeline are drop-downs: the headings read as a summary, and the detail is one click away. The brief is shorter, two of the workflow points are cut, and the main screens are a 2×2 grid. About 1,000 words show by default, down from about 1,850.

**Consequences.** Headings on folded entries must make sense alone, because most readers see only those.

### D46. Small things that make it shareable

**Context.** Every page shared the same link preview, moving between pages flashed, and an AI assistant asked about Cooper had to piece the answer together from HTML.

**Decision.**
- Each project page has its own link-preview card: its title beside its picture. `scripts/build-project-images.mjs` draws them as JPEGs, because not every app previews WebP. The generator fails if a page's card is missing.
- Pages cross-fade with CSS `@view-transition`, and the nav holds still. No JavaScript: browsers without it load pages as before, and it is off under reduced motion. The rule is in both `app/globals.css` and `public/projects/site.css`, because it must be on both pages to run.
- Tapping the ball in the hero bowls it again. It is decoration, so screen readers and the Tab key skip it.
- `/llms.txt` gives AI assistants the CV and projects as Markdown. `lib/llms.ts` builds it from the same content as the pages, with the professional contacts only.

**Consequences.** A new project page needs an entry in the script's `PICTURES` list before the generator will build it.

### D47. CricketStatsHub is about the cleaning, and datasets live with their code

**Decision.**
- CricketStatsHub has its own write-up: a pipeline diagram, the rules it applies and how the output is checked. It leaves out the repository's Big Bash dashboard, which Cooper wants redesigned before it is shown.
- The two Brownlow CSVs (71 MB) are gone from `public/`. The 2023 and 2024 pages link to the [AFLBrownlowPredictor](https://github.com/CooperDenny/AFLBrownlowPredictor) repository instead, as 2025 already did.

**Consequences.** Every figure on the CricketStatsHub page comes from that repository's README and commit history. The CSVs remain in this repository's git history, so a full clone is no smaller.

### D48. The write-ups have something to try

**Context.** The Brownlow write-ups each told one season's story, and the arbitrage page explained a sum the reader couldn't try.

**Decision.**
- All three Brownlow write-ups share an "All three seasons" section: a scorecard and a player lookup. `BrownlowSeasons` computes it from the season tables inside the reports, so it can't disagree with them. The one exception is the 3-vote rate, which comes from the pages' own metrics.
- The scorecard leaves out accuracy, for the reasons in D11.
- The arbitrage page has a two-way calculator. Its starting odds are made up, and the page says so.
- Both sit in the generated header, above the untouched report. `public/projects/widgets.js` runs them, and each arrives with a worked example in the HTML, so nothing is blank without JavaScript.
- The 404 page is a missing value.

**Consequences.** Re-knitting one Brownlow report changes the section on all three pages, so commit all three.

### D49. Power BI loads when asked for

**Context.** An audit of every page at 390px and 1280px found each Power BI page downloading about 6 MB, nearly all of it the embedded dashboard. It also found the knitr reports without a page language, a main landmark, alt text on their plot, or a way to scroll wide tables by keyboard.

**Decision.**
- The two Power BI pages open on a picture of the dashboard that links to the full-screen version. The live embed is in a drop-down and loads when it is opened. The pages now download about 0.4 MB.
- `SetLanguage`, `MarkMain` and `DescribePlot` fix the reports from outside, without touching their text. `widgets.js` makes their scrolling tables reachable by keyboard.

**Consequences.** One minor finding is left: DataTables' row-number column has an empty heading, which comes from knitr.

### D50. The 2026 season, a baseline and the board

**Context.** The 2026 predictions were committed on 28 August 2026 and the count was on 21 September, so 2026 is the model's first result that was public before the votes were. It was also the first season in which [umpires were given player statistics before voting](https://www.afl.com.au/news/1469148/umpires-to-be-given-statistics-in-16-categories-before-casting-brownlow-medal-votes). And no write-up had shown whether the model beats simply copying the coaches' votes.

**Decision.**
- 2026 gets its own write-up, and the shared section covers four seasons.
- **The rule change is stated wherever the 71% is.** The model's 3-vote rate jumped from 59% to 71%, but coaches' votes alone jumped from 51% to 64%, so the model can't take all the credit.
- The shared section compares the model with coaches' votes alone, and gives the medal chance it gave each winner, misses included (Rowell 8%). The figures come from `analysis/results.json` in AFLBrownlowPredictor, copied to `content/brownlow-analysis.json`.
- The predictions board is published at `/projects/afl-brownlow-2026/board/`. `scripts/copy-brownlow-board.py` copies it. [D51](#d51-the-board-matches-the-site-and-2026-leads) gives it the site's style and hosts the player photos.
- The home page names both winners the model picked, 2024 and 2026. The CV's metrics stay the 2024 ones (D11).

**Consequences.** The board is 7 MB, about 0.7 MB compressed, and loads only when opened. The project list in `content/projects.json` puts 2026 first.

### D51. The board matches the site, and 2026 leads

**Context.** Cooper asked (January 2027) for the predictions board in the site's style, with a photo beside every player, and for the home page to lead with 2026 rather than 2024.

**Decision.**
- `scripts/copy-brownlow-board.py` keeps the board's data and behaviour and replaces its look: the site's navigation and header, and `public/projects/board.css` in place of its own styles. Vote squares are shades of navy, and the boxes and chips are gone. The board in AFLBrownlowPredictor is unchanged.
- Player photos are 112px WebP copies in `board/players/`, 2.5 MB in all, loaded as they scroll into view. Past results and the older seasons' link previews use each season's own headshot, from the photo links in `brownlow_data_2026.csv`, so nobody wears a later club's jumper. They are the AFL's headshots, so if the AFL objects, delete the folder and the board falls back to initials.
- The home-page picture shows the 2026 top five with their photos, and the metrics are 2026's: r = 0.94, MAE 1.8, 71% of 3-vote players. The reasons in D11 for leaving out accuracy still hold.
- The CV says 2026 was the first season umpires saw player statistics before voting. It no longer says player position improved the 2024 model, because refitting without it gave almost the same result.

**Consequences.** When the navigation changes, run the copy script again: `build-project-pages.py --check` doesn't cover the board.

### D52. A cricket records finder

**Context.** Cooper asked (January 2027) for a page where anyone can filter their way to a record, such as which batters averaging 50+ in Tests have the best strike rate in Australia, and for single innings as well as players' totals. Cricsheet's Tests only start in December 2001, so careers before then would have been missing or cut short.

**Decision.**
- It lives at `/projects/cricket-stats-hub/records/`, under CricketStatsHub, whose data it uses. It isn't in `content/projects.json`, so it adds no home-page entry and no "Next project" stop.
- There is no server. Each format is one JSON file of innings, and `engine.js` adds them up in the browser. Nothing is precomputed, so any mix of filters works.
- Conditions on players ("average at least 50") are judged on their whole record in the format. Filters on matches apply only to the figures being ranked.
- Men's Tests that Cricsheet doesn't have come from [a dataset of ESPNcricinfo scorecards on Hugging Face](https://huggingface.co/datasets/bhuvaneshprasad/test-cricket-dataset-1877-2014). In the 786 Tests found in both, 28,640 of 28,641 batting innings agree. **The dataset states no licence**, and the page names and links it. To drop it, take `read_test_history()` out of CricketStatsHub's `generate_explorer_data.R` and run that again: Tests would then start in 2001.
- The page says what is missing: Afghanistan's men's matches, which Cricsheet withholds, and anything before its records begin.
- A strike rate needs balls faced for at least nine innings in ten. Otherwise it is blank, as for Bradman.
- The home-page picture is the finder's answer to its opening question, drawn by the same `engine.js`.

**Consequences.** The data is 11 MB, but a visitor downloads one format at a time: at most about 0.6 MB compressed. It doesn't update itself ([how to refresh it](project-pages.md#refresh-the-cricket-records-finder)). `scripts/check-cricket-records.mjs` checks known records on every pull request.
