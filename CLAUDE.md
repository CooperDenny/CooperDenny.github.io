# CLAUDE.md

Instructions for AI coding agents working in this repository. Humans: start with [README.md](README.md).

**What this is:** Cooper Denny's portfolio and CV — Next.js 14 (App Router, TypeScript strict), statically exported to GitHub Pages, plus nine project pages produced by a Python generator. Audience: data-science recruiters and hiring managers. Live at <https://cooperdenny.github.io>.

## Read before changing

| Task | Read |
|---|---|
| Change copy / add a job, project, skill | [docs/editing-content.md](docs/editing-content.md) |
| Change code structure | [docs/architecture.md](docs/architecture.md) |
| Change styles or tokens | [docs/design-system.md](docs/design-system.md) |
| Touch `public/projects/` or `scripts/` | [docs/project-pages.md](docs/project-pages.md) |
| Reverse an existing choice | [docs/decisions.md](docs/decisions.md) — find the record first |

## Hard rules

**Content and claims**
- Never invent facts or metrics. Every claim must trace to a real role, a project write-up, or a published result.
- Never headline the Brownlow model's game-level accuracy (it equals the all-zeros baseline). Use the 2026 season: r = 0.94, MAE 1.8, 71% 3-vote recall, and Daicos picked before the count. On the CV and the write-ups, say that umpires saw player statistics for the first time that year ([D11](docs/decisions.md#d11-brownlow-results-are-reported-without-headline-accuracy)).
- The Brownlow model is one consolidated card linking to every season's write-up. Never one card per season.
- Don't add collaboration tools (Slack, Teams, Zoom, Drive, Office) to Skills.

**Architecture** ([rules](docs/architecture.md#the-rules))
- One source per fact. Copy → `content/profile.ts` or `scripts/project_pages/content.py`; project slugs/titles/order → `content/projects.json`; name/role → `content/identity.json`; URL/GA/fonts → `config/site.json`; colours/spacing → `public/tokens.css`; icons → `content/icons.json`; section anchors → `content/sections.ts`. Don't duplicate any of these.
- `components/` import **types** from `content/types.ts` (plus `sections.ts` and `selectors.ts`), never content data. Only `app/*` imports `content/profile.ts`. `content/`, `lib/` and `config/` never import from `components/`.
- No copy in components. No derivation in JSX: put it in `content/selectors.ts`. No hard-coded `'#anchor'`: use `anchor()`.
- React: function components and composition only; `'use client'` only where state or effects are required.
- Generator: extend with a new `Transform` or `ReportExtension` (registered in `site.py`), never `if slug == …` in `ReportPage`.

**Platform** ([D01](docs/decisions.md#d01-static-export-to-github-pages))
- Static export only: no API routes, server actions, middleware, ISR, `rewrites`/`redirects`, or `next/image` optimisation. `next start` doesn't work; use `npm run start`.
- Plain `<img>`, self-hosted WebP at most 2× display size. No hot-linked images.
- No icon fonts (inline SVG via `content/icons.json`). Fonts via `<link>`, not `next/font`.

**Design** ([design system](docs/design-system.md))
- Colours only via tokens; every new colour must meet WCAG AA (4.5:1) against the backgrounds it sits on.
- One light theme ("Test match day"): no dark mode, theme switch or theme script ([D26](docs/decisions.md#d26-test-match-day-light-theme-playhq-type-and-a-photo-hero)). In the nav and hero, use `--band-*` tokens, never `--accent`. Navy is the only colour, even for the ball; never add a second accent.
- Home-page sections alternate grey (`--bg-alt`) and paper, and that is the only thing separating them: no rules between sections or entries, no cards, chips, pills, glows or glass; monospace only for code; plain section headings. Hairlines are for real data tables only ([D41](docs/decisions.md#d41-grey-and-paper-sections-instead-of-rules)). The colours are ink, paper, grey and one navy, ball included; only Contact and the footer sit on it, kept short ([D40](docs/decisions.md#d40-navy-is-the-one-colour)).
- Every project gets the same entry on the home page: a 16:9 picture of the real thing (hidden below 600px), title, one sentence, tools, links. Never feature one over the others ([D42](docs/decisions.md#d42-every-project-gets-even-weight)).
- The hero is Cooper's profile picture beside his name, with no photo masthead ([D29](docs/decisions.md#d29-the-hero-is-a-profile-picture-not-match-photos)). Hero motion plays once, in under five seconds, and lands still under reduced motion; anything longer needs a pause button.
- Mobile-first: base styles for phones, `min-width` at 600px and 861px. No horizontal scroll from 320px to 1440px. Touch targets ≥ 44px (`--tap`).
- Never hide content until JavaScript runs (no scroll-reveal) ([D08](docs/decisions.md#d08-no-scroll-triggered-reveal-animations)).
- The home page's first phone screen must keep: name, headline, pitch, CTAs ([D06](docs/decisions.md#d06-the-home-page-is-designed-against-drop-off), [D28](docs/decisions.md#d28-a-quieter-hero-and-shorter-sections)).
- `/cv/` prints on at most two A4 pages, with no entry split across the break ([D22](docs/decisions.md#d22-the-résumé-is-two-pages)). `npm run build` prints it to the downloadable PDF and fails past two pages; links on `/cv/` must be absolute URLs ([D34](docs/decisions.md#d34-the-cv-is-a-real-pdf-skills-first)).

**Project pages**
- Never show epcc.org.au's admin portal in screenshots; describe it in words ([D43](docs/decisions.md#d43-the-feature-tour-folds-away-and-leaves-out-the-admin-portal)).
- Never hand-edit `public/projects/<slug>/index.html`. Edit the inputs, run `python3 scripts/build-project-pages.py`, and commit the output. CI fails if pages are stale.
- Never modify the body of the knitr reports; the generator only wraps them.
- Shared project-page classes use the `cd-` prefix (Bootstrap 3 is present on the reports).

## Verify before committing

```bash
npx tsc --noEmit
npm run lint                                     # must report no warnings or errors
python3 scripts/build-project-pages.py --check   # must report "all project pages up to date"
npm run build
```

For visual changes, also check 320px, 390px and desktop widths ([checklist](docs/development.md#verifying-layout)), and that `/cv/` still prints on two pages at most.

## Keep the docs true

If you change behaviour, a file location, a command, or a convention, update the matching doc in `docs/` in the same commit. If you make a non-obvious decision, add a record to [docs/decisions.md](docs/decisions.md).
