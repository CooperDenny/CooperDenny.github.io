# Design system

"Test match day": tokens, the one light theme, layout rules, components, motion and accessibility standards. The home page is drawn as **a scorebook** ([D32](decisions.md#d32-the-home-page-is-a-scorebook)): ink on paper, ruled lines, tabular figures, no cards. Everything you need to change how the site looks without breaking it.

## Contents

- [Principles](#principles)
- [Design tokens](#design-tokens)
- [One theme](#one-theme)
- [Layout and breakpoints](#layout-and-breakpoints)
- [Typography](#typography)
- [The hero](#the-hero)
- [Components](#components)
- [Motion](#motion)
- [Accessibility standards](#accessibility-standards)
- [Print](#print)
- [Stylesheets: what goes where](#stylesheets-what-goes-where)
- [Adding a token](#adding-a-token)

---

## Principles

1. **Tokens, not values.** Components never hard-code a colour, font or spacing value; they use a `var(--token)` from [`public/tokens.css`](../public/tokens.css). The deliberate exceptions are listed under [Deliberate fixed colours](#deliberate-fixed-colours).
2. **Mobile first.** Base styles are for a phone; `min-width` media queries add the larger layouts.
3. **Evidence first.** Layout decisions serve one goal: a recruiter sees the important things before they leave ([decision D06](decisions.md#d06-the-home-page-is-designed-against-drop-off)).
4. **Accessible by default.** AA contrast, 44px touch targets, keyboard-operable, respects reduced motion, and nothing moves for more than five seconds (so nothing needs a pause button).
5. **Cricket, not costume.** The sport shows up in the structure (a scorebook's ruled rows and figures) and one detail (the ball and its delivery underline), never as slang or fake scores.
6. **Structure, not boxes.** Sections open on a heavy ink rule; entries are rows separated by hairlines, with dates or labels in a fixed left column. No cards, chips, pills, glows or alternating section bands ([D32](decisions.md#d32-the-home-page-is-a-scorebook)).

---

## Design tokens

All tokens live in [`public/tokens.css`](../public/tokens.css) on `:root`. They're loaded by the Next.js app (`@import` at the top of `app/globals.css`) and by every project page (`<link href="/tokens.css">`), so the whole site has exactly one palette.

### Colour

| Token | Value | Use |
|---|---|---|
| `--bg` | `#fcfbfa` | Page background: a cool flannel white, never cream |
| `--bg-alt` | `#f4f2f1` | The CV page's backdrop |
| `--surface` | `#ffffff` | Logo tiles, the CV sheet, `/links/` buttons, folded code on reports |
| `--surface-2` | `#eeebea` | Inline code, the Power BI placeholder, table hover |
| `--border` / `--border-strong` | `#e2dedd` / `#cdc8c7` | Decorative borders and rules only |
| `--rule` | `#cdc8c7` | The scorebook hairline between rows; decorative only |
| `--rule-heavy` | `#1a1718` | The ink rule that opens each section, the hero's closing double rule, the leaderboard's top and bottom |
| `--control-line` | `#86807f` | Ghost-button and toggle edges (3:1 or more on every surface) |
| `--text` | `#1a1718` | Body text, headings: ink, a neutral near-black |
| `--text-muted` | `#4a4546` | Secondary text |
| `--text-faint` | `#676162` | Tertiary text: dates, captions, labels |
| `--accent` | `#16305c` | Navy: links, primary buttons, the leaderboard, the ball, the arrows on project rows ([D40](decisions.md#d40-navy-is-the-one-colour)) |
| `--accent-strong` | `#24467f` | Primary button hover |
| `--accent-ink` | `#ffffff` | Text on `--accent` |
| `--accent-soft` | `rgba(22, 48, 92, 0.08)` | Tinted backgrounds (badges) |
| `--focus` | `#1a1718` | Focus rings |
| `--ball` / `--ball-shine` / `--ball-shade` | `--accent` / `#5f82bf` / `#081228` | The ball: the accent, with its highlight and shadow |
| `--ball-seam` | `#f4f1ea` | The stitches on the SVG ball (`ui/CricketBall`); decorative only |
| `--hover-tint` | `rgba(26, 23, 24, 0.05)` | Hover wash on ghost buttons and nav links |
| `--code-bg` | `#f6f4f3` | Code blocks on project pages |
| `--shadow` / `--shadow-glow` | soft grey / navy ring | The mobile menu sheet, the CV sheet and `/links/` only; the home and project pages have no shadows |

**The band.** The nav, the mobile menu sheet and the home hero sit on a band that is the same white as the page:

| Token | Value | Use |
|---|---|---|
| `--band` | `#fcfbfa` | Band background (nav, mobile menu sheet, hero, phone action bar) |
| `--band-text` / `--band-muted` | `#1a1718` / `#4a4546` | Text on the band |
| `--band-accent` / `--band-accent-ink` | `--accent` / `#ffffff` | Primary buttons on the band |
| `--band-line` | `rgba(26, 23, 24, 0.12)` | Rules on the band |

**The close.** Contact and the footer sit on the accent navy, and remap the page tokens to these:

| Token | Value | Use |
|---|---|---|
| `--close` | `--accent` | Background |
| `--close-text` / `--close-muted` | `#fcfbfa` / `#d3dcec` | Text |
| `--close-line` / `--close-control` | translucent white / `#93a7cb` | Rules / ghost-button edges |

On the band, always use the `--band-*` tokens, not `--accent`, so the band can change without touching the page palette. `--band` is also read for `theme-color` and by the project pages, so changing it changes the browser bar and every project header too.

The navy hero and its `--hero-*` tokens ([D31](decisions.md#d31-the-hero-is-a-navy-band)) were removed by D32: the hero is paper again, in `--band-*` tokens.

### Type, shape, motion and layout

| Token | Value | Use |
|---|---|---|
| `--font-display` | Barlow Condensed (700–900), then Arial Narrow | `h1`, `h2` (upper case), the brand, and the featured project's title (normal case) |
| `--font-sans` | Barlow (400–700), then system UI fonts | All other text |
| `--font-mono` | IBM Plex Mono (500–600), then system monospace | Code on project pages only |
| `--radius` / `--radius-sm` | `12px` / `6px` | `/links/` and the CV sheet / buttons, logo tiles, nav controls, images |
| `--ease-out` / `--ease-ball` | cubic-béziers | General easing / a ball decelerating |
| `--dur-fast` / `--dur` | `160ms` / `280ms` | Colour changes / movement |
| `--tap` | `44px` | Minimum touch-target size |
| `--container` | `1120px` | Max content width (home page) |
| `--gutter` | `16px` → `24px` at ≥ 600px | Horizontal page padding |
| `--nav-h` | `56px` → `64px` at ≥ 861px | Sticky nav height (also offsets anchor scrolling) |
| `--section-y` | `48px` → `64px` → `80px` | Vertical section padding |

Project pages add one local token, `--cd-wrap: 860px`, a narrower reading column defined in `public/projects/site.css`.

---

## One theme

The site has **one light theme**: no dark mode, no theme switch, and no theme script ([decision D26](decisions.md#d26-test-match-day-light-theme-playhq-type-and-a-photo-hero)). `:root` sets `color-scheme: light`.

- **Browser chrome.** `<meta name="theme-color">` is `--band` (read from `tokens.css` at build time, never hard-coded), so the browser bar runs into the nav.
- **Don't add a dark theme back** without reversing D26: it would need a second value for every colour, a no-flash script in every page's `<head>`, and toggles in both kinds of nav.

### Contrast

Every text colour meets **WCAG AA (≥ 4.5:1)** against every background it's used on. The tightest pairs:

| Pair | Ratio |
|---|---|
| `--text-faint` on `--surface-2` | 5.11:1 |
| `--text-faint` on `--bg-alt` | 5.43:1 |
| `--text-faint` on `--code-bg` | 5.53:1 |
| `--text-muted` on `--surface-2` | 7.94:1 |
| `--accent-ink` on `--accent-strong` (button hover) | 9.30:1 |
| `--accent` on `--surface-2` | 10.99:1 |
| `--close-muted` on `--close` | 9.44:1 |
| `--close-text` on `--close` | 12.61:1 |

Non-text edges: `--control-line` is 3.48:1 on `--bg-alt` and 3.88:1 on `--surface`.

If you change a colour, re-check it against `--bg`, `--bg-alt`, `--surface`, `--surface-2` and `--code-bg`, for example with the [WebAIM contrast checker](https://webaim.org/resources/contrastchecker/).

### Deliberate fixed colours

| Element | Why |
|---|---|
| `favicon.svg` and `images/ball.svg` | Image files can't read tokens, so the navy is copied into them |
| Report plots (`.cd-report .section img`): white background | ggplot output has a white background baked in |

---

## Layout and breakpoints

| Breakpoint | Meaning | Typical changes |
|---|---|---|
| base (< 600px) | Phones | 104px round photo beside the stacked name; every row stacks (date, then entry); contact labels sit above their values; hamburger menu, sticky action bar |
| `min-width: 600px` | Large phones, small tablets | 176px photo from 600px; contact rows go to one line |
| `min-width: 861px` | Desktop | 288px photo beside the copy; rows become two columns (a 14rem date or label column, then the entry); each major project's claim sits beside its evidence; inline nav, sticky bar hidden |

One component-specific exception: on project pages, the nav's "Projects" label collapses to its arrow icon below 420px, so the nav fits a 320px screen.

Every layout must work from **320px to 1440px wide with no horizontal scroll**. That's checked as part of [verification](development.md#verifying-layout).

---

## Typography

- **PlayHQ's type family.** Barlow for text and Barlow Condensed for display, the family PlayHQ's participant portal uses; IBM Plex Mono for code. All three come from Google Fonts via `<link>`; the URL is in `config/site.json` ([D05](decisions.md#d05-fonts-load-via-link-icons-are-inline-svg), [D26](decisions.md#d26-test-match-day-light-theme-playhq-type-and-a-photo-hero)). PlayHQ's paid display face (Athletics) is not used.
- Display type (`h1`, `h2`, the brand) is Barlow Condensed, upper case, weight 800–900, tight line height. Section headings are plain labels: Experience, Projects, Skills, Education, Contact. Project and job titles stay in normal case.
- **Figures line up** ([D38](decisions.md#d38-one-green-and-a-green-ending)): dates and results use `.figure`, Barlow with `tabular-nums`. Monospace is for code only. Labels, tools and skills are never letter-spaced capitals.
- Tools and skills are one plain comma-separated line (`ui/Tools`, `commaList()`), not chips.
- Headings use `text-wrap: balance`, and paragraphs `text-wrap: pretty`, to avoid orphans.
- **Code ligatures are off** in code blocks, so R's `<-` and `%>%` show as typed.

---

## The hero

The home hero (`components/home/Hero.tsx`) is server-rendered and deliberately quiet ([D28](decisions.md#d28-a-quieter-hero-and-shorter-sections), [D29](decisions.md#d29-the-hero-is-a-profile-picture-not-match-photos)), on plain paper closed by a double ink rule, like the head of a scorebook page ([D32](decisions.md#d32-the-home-page-is-a-scorebook)):

1. **The profile picture** (`profile.portrait`): a round crop with a thin ink ring. It sits beside the name at every width: 104px on phones, 176px from 600px, 288px on desktop, from the 576px `hero-image.webp` (or the 160px `hero-avatar.webp` where that's enough).
2. **The copy**: a plain role line ("Data Scientist at PlayHQ", from `roleAt()`) with the location under it, the name in display type **stacked on two lines**, the biggest thing on the site ([D37](decisions.md#d37-the-name-leads-the-hero)), the headline, the pitch and the actions: CV, LinkedIn (labelled, since it's the fastest way to reach Cooper), and Email and GitHub as icons.
3. **The delivery underline**: the name's second line carries an ink rule that draws as an SVG cricket ball (`ui/CricketBall`, with a tilted, stitched seam) rolls in and comes to rest just past its end. It plays once, in under two seconds, so the hero needs no pause button.

The hero is about 500px tall on a 390px phone and 690px on desktop, so the next section still starts on the first screen. Every piece is a direct grid item of `.hero__inner`, placed by `grid-template-areas` at each breakpoint.

There is no photo masthead, tracking overlay, chart console, HUD, proof strip, core-stack line, role pill or live dot any more (D28, D29, D32). The portrait is data in `content/profile.ts`; see [Editing content](editing-content.md#the-profile-picture).

---

## Components

Home-page and CV styles live in `app/globals.css`, in BEM-style blocks (`.block__element--modifier`). The main building blocks:

| Class | Component | Notes |
|---|---|---|
| `.btn` + `--primary` / `--ghost` / `--small` / `--icon` | `ui/ActionLink` | Square-cornered (`--radius-sm`) button, at least 44px tall (`--small` keeps a 44px hit area); no glow |
| `.actions` | Hero, Contact | A wrapping row of buttons |
| `.text-link` | FeaturedEntry | Navy link with an arrow that nudges on hover |
| `.drawn` | FeaturedEntry, ProjectLinkList | A thin rule under link text; a thicker one draws across it on hover, following a title that wraps |
| `.figure` | everywhere | Barlow's tabular numerals, for dates and results |
| `.bullets` | `ui/Bullets` | Plain list; the marker is a short ink rule |
| `.tools` | `ui/Tools` | "Tools" in bold, then the tools as one comma-separated line |
| `.section` | `ui/Section` | Opens on a 2px `--rule-heavy` rule and a plain `h2`, no label above it |
| `.ledger`, `.ledger__row`, `.ledger__meta`, `.ledger__body` | Experience, Projects, Skills, Education | **The scorebook**: rows split by `--rule` hairlines; on desktop a 14rem left column (dates, skill group) and the entry beside it |
| `.entry__head` | Experience, Education | Small logo beside the title and organisation |
| `.hero__photo`, `.hero__role` | Hero | The round profile picture with its ink ring; the plain role line |
| `.delivery` | Hero + `ui/CricketBall` | The name's underline: an ink rule that draws as the SVG ball rolls to rest just past its end |
| `.featured` | FeaturedEntry | A major project: claim, tools and links on the left, evidence on the right ([D36](decisions.md#d36-projects-show-their-evidence)) |
| `.seasons`, `.board`, `.gap`, `.dot` | SeasonLeaderboard | Radio-and-CSS season switch; a table between ink rules; the model (hollow ring) and actual votes (solid dot) on one line, drawn from zero to the same scale in every season |
| `.shot` | ProjectShot | A captioned product screenshot with a hairline edge |
| `.project` | ProjectRow | A ruled row; the title link is stretched over the row, its arrow nudges and a rule draws under the title on hover |
| `.more-projects` | ProjectLinkList | "Earlier work": compact ruled rows |
| `.contact`, `.footer` | Contact, Footer | The navy close of the page: page tokens remapped to `--close-*`, ending on `.contact__name` |
| `.contact__list`, `.contact__item` | Contact | Ruled rows: icon, label, value (label above value on phones) |
| `.logo` (+ `--wide`) | `ui/Logo` | Small white logo tile with a hairline edge |
| `.mobile-cta` (+ `--shown`) | MobileCta | Fixed bottom bar on phones; reserves `env(safe-area-inset-bottom)` |
| `.bio`, `.bio__link` | LinkInBio | `/links/`: 480px column, 58px-tall link buttons, safe-area padding |

Project pages are scorebook pages too ([D32](decisions.md#d32-the-home-page-is-a-scorebook)), with the same vocabulary under a `cd-` prefix (`.cd-btn`, `.cd-tools`, `.cd-glance`, …), defined in `public/projects/site.css` and, for the R Markdown reports, `public/projects/report.css`. Their header (`.cd-hero`) is plain paper closed by a double ink rule, with a display-type title and a CSS-only delivery underline (an ink rule that draws, the ball at its end), and no kicker above the title. "At a glance" opens on an ink rule, its parts are ruled rows and its figures a small results table; the jump links are a ruled index; every article and report section opens on an ink rule; report tables sit between ink rules with hairline rows. Hand-page bodies also have building blocks for figures, system maps, ruled entries, timelines, bar charts and screenshot galleries, listed in [Project pages → Body building blocks](project-pages.md#body-building-blocks). The prefix is needed because the R Markdown reports load Bootstrap 3, which already defines `.btn`, `.nav` and others ([decision D02](decisions.md#d02-project-pages-are-static-html-not-react)).

---

## Motion

- CSS animates **transform and opacity of decoration only**, and plays on first paint. Text never waits on JavaScript or an animation to appear ([D08](decisions.md#d08-no-scroll-triggered-reveal-animations)): the name rises from an offset, never from invisible.
- The hero needs no JavaScript at all: its only motion is CSS that plays once on load (the name rising, the ball rolling in).
- Nothing moves for more than five seconds, so there is no pause button. Anything added that does must come with one (WCAG 2.2.2).
- Two motions answer the reader: the leaderboard's dots slide when the season changes, and a rule draws under project links on hover ([D38](decisions.md#d38-one-green-and-a-green-ending)).
- `prefers-reduced-motion: reduce` lands every animation on its final frame.

---

## Accessibility standards

| Standard | How it's met |
|---|---|
| Contrast ≥ 4.5:1 | Token palette checked ([table above](#contrast)) |
| Touch targets ≥ 44px | `--tap` on every button, nav link, menu toggle; whole project rows are links |
| Keyboard | Everything is a real `<a>` or `<button>`; visible `:focus-visible` outline; Escape closes the mobile menu |
| Pause, stop, hide | Nothing moves for more than five seconds, so no control is needed |
| Skip link | "Skip to content" is the first focusable element on every page with a nav; `/links/` has none |
| Screen readers | The profile picture has alt text; the delivery ball is `aria-hidden`; icon-only buttons have `aria-label`; the hidden sticky bar is `aria-hidden` with `tabindex="-1"` |
| Reduced motion | See [Motion](#motion) |
| Works without JavaScript | No content is hidden until scripts run ([decision D08](decisions.md#d08-no-scroll-triggered-reveal-animations)) |
| Zoom / text size | Relative units for type; no fixed-height text containers |

---

## Print

`/cv/` prints on **at most two A4 pages** (`@page { size: A4; margin: 10mm 13mm }`, 10pt body type). CV items and section headings avoid page breaks (`break-inside` / `break-after: avoid`), so no entry splits across pages. In print, the nav, footer, sticky bar and toolbar are hidden, and the sheet loses its card styling. The download on `/cv/` is this print layout, saved by the build. If you add content, check the page count: see [Development](development.md#checking-the-cvs-page-count).

---

## Stylesheets: what goes where

| File | Loaded by | Contains |
|---|---|---|
| `public/tokens.css` | Every page | Tokens only: the palette and the breakpoint overrides |
| `app/globals.css` | Home, CV, `/links/` (bundled by Next) | Reset, base, components, hero, print |
| `public/projects/site.css` | Project pages | Shared project-page chrome (`cd-` classes) |
| `public/projects/report.css` | Report pages only | Overrides for pandoc, Bootstrap 3 and DataTables, scoped to `.cd-report` |

Tailwind is installed, but its preflight reset is disabled and existing components don't use utilities. Prefer extending the semantic classes ([decision D03](decisions.md#d03-tailwind-preflight-is-disabled)).

---

## Adding a token

1. Add it to `:root` in [`public/tokens.css`](../public/tokens.css).
2. Check contrast if text will sit on it, or it will sit behind text.
3. Use it as `var(--name)` in any stylesheet.
4. Run `python3 scripts/build-project-pages.py --check`. Token changes don't alter project-page HTML, but the check confirms nothing else drifted.
