"""Project-page copy — data only.

HAND_PAGES are generated in full; REPORT_PAGES only get the shared header/summary
injected above their knitr body. Titles come from content/projects.json (the catalog)
when a page omits "title". Whether an action opens in a new tab is derived from its URL.
Rule: every claim must be traceable to the project itself. No invented metrics.
"""

from __future__ import annotations

HAND_PAGES: dict[str, dict] = {
    "eildon-park-cricket-club": {
        "description": "How Cooper Denny designed, built and still runs epcc.org.au: a production Next.js and Supabase platform for Eildon Park Cricket Club, with 37 seasons of stats, live Play Cricket data, an admin portal, an email platform, an in-browser video editor, a clubroom TV and an MCP server for AI assistants. 531 commits and 131 pull requests in its first eight months.",
        "lede": "I designed, built and still run <a href=\"https://epcc.org.au\" target=\"_blank\" rel=\"noopener noreferrer\">epcc.org.au</a>, Eildon Park Cricket Club’s website. It began as a stats page and is now the club’s platform: <strong>every senior season since 1989/90 joined to live Play Cricket data</strong>, an admin portal the committee runs the club from, an email platform, an in-browser highlights editor, a clubroom TV and an MCP server for AI assistants. 531 commits and 131 merged pull requests in its first eight months, from March to November 2026.",
        "meta": "Since March 2026 · Solo, built with Claude Code",
        "stack": ["Next.js 14", "TypeScript", "Supabase (Postgres, RLS)", "Play Cricket API", "Amazon SES", "WebCodecs", "MCP", "Claude Code", "Netlify"],
        "actions": [
            {"label": "Visit epcc.org.au", "href": "https://epcc.org.au", "icon": "external"},
            {"label": "Open the player stats", "href": "https://epcc.org.au/stats", "icon": "external"},
        ],
        "glance": {
            "question": "Can one volunteer give a community cricket club a website it owns, with decades of accurate records, live match data and the tools to run the club, and keep it improving every week without it falling over?",
            "did": [
                "Cleaned 36 seasons of club records into one player-season dataset and joined it to 1,100+ archived Play Cricket scorecards, with live figures from 2026/27, so every number on the site is derived, never typed in.",
                "Built the whole platform with Claude Code, by November 2026: 21 public pages, a 20-screen invite-only admin portal, 8 Postgres tables behind 19 row-level security policies, and integrations with Play Cricket, Amazon SES and Open-Meteo.",
                "Ran it like a product: every change through a pull request, architecture decision records for every load-bearing choice, and a rulebook (<code>CLAUDE.md</code>) that turns each outage or near miss into a rule.",
            ],
            "outcome": "The club’s front door, mailing list, match centre, video desk and clubroom screen in one system, with <strong>no manual upkeep</strong> for stats: 800+ players, 320,000+ runs and 15,000+ wickets that recalculate themselves as games are played.",
            "metrics": [("800+", "Players with a page, since 1989/90"), ("1,100+", "Play Cricket scorecards archived"), ("131", "Pull requests merged in the first 8 months"), ("8", "Read-only MCP tools for AI assistants, at launch")],
            "note": "Build figures (commits, pull requests, pages, tables) are from the first eight months, to November 2026. Player, scorecard, run and wicket counts are minimums: the live site’s totals only grow.",
        },
        "toc": [
            ("The brief", "brief", False),
            ("What’s on it", "tour", False),
            ("Architecture", "architecture", False),
            ("The data", "data", False),
            ("Decisions", "decisions", False),
            ("Hard problems", "problems", False),
            ("How I build it", "workflow", False),
            ("Still iterating", "iterating", False),
            ("Feature tour", "feature-tour", True),
        ],
        "galleries": {
            "home": {
                "title": "Homepage",
                "intro": "One long page that answers the questions people arrive with: what’s on, how we’re going, and how to join.",
                "folder": "tour",
                "columns": 2,
                "shots": [
                    ("home-hero", "Homepage hero: “A proud past. An exciting future.” over a photo of the ground, with Register to play, Junior programs, About the club and Contact us buttons", "The hero: the club’s pitch and four calls to action, with Register to play first."),
                    ("home-news", "Latest News section with three article cards and a Gold sponsor banner below", "Latest news, followed by a dedicated banner for each Gold sponsor."),
                    ("home-programs", "Competitions and Programs cards: senior, veterans, junior and Smash Series cricket", "Competitions and programs, each linking to its own page."),
                    ("home-fixtures", "This Weekend list of club games with teams, scores and venues, above Recent Results", "This weekend’s games, straight from Play Cricket."),
                    ("home-results", "Recent Results grid with win and loss chips and both teams’ scores", "Recent results across every team, with scores."),
                    ("home-calendar", "Club Calendar widget listing the week’s training sessions, games and events", "This week at the club: training, games and social events in one list."),
                    ("home-records", "Club Record Holders: career leaders for runs, wickets and games, with a team picker", "All-time record holders, filterable by XI."),
                    ("home-highlights", "Latest Highlights: three video cards from the club’s YouTube channel", "The latest videos from the club’s YouTube channel."),
                    ("home-ground", "Find Us in Rowville: a Google map of Eildon Park above the weather at the ground", "Where the ground is, and the week’s weather there."),
                    ("home-footer", "Site footer with the mailing-list sign-up form, sponsor strip, club address and links", "Every page ends with the mailing-list sign-up and the sponsor strip."),
                    ("search", "Site search open over the homepage, listing player results for the name Denny", "Site search covers players, matches and news."),
                ],
            },
            "match": {
                "title": "Fixtures and match centre",
                "intro": "Every game the club plays gets a page, built from Play Cricket’s data: no one types up a scorecard.",
                "folder": "tour",
                "columns": 2,
                "shots": [
                    ("fixtures", "Fixtures and Results page with team and season pickers above a list of games", "Fixtures and results for any team and season."),
                    ("fixtures-ladder", "Competition ladder with the club’s team highlighted", "The ladder for each team’s competition, with the club’s row highlighted."),
                    ("match-scorecard", "Match centre banner with both teams’ scores and result, above the scorecard tab", "The match centre: scores, result and a replay link, then the scorecard."),
                    ("match-ballbyball", "Ball-by-ball tab: each over as a row of deliveries with runs and wickets", "Ball by ball, over by over."),
                    ("match-highlights", "Highlights tab: a grid of playable video clips for the match’s boundaries and wickets", "Every highlight clip Play Cricket recorded for the game."),
                    ("match-graphs", "Worm graph comparing both teams’ runs by over, with Manhattan and run-rate tabs", "Worm, Manhattan and run-rate graphs."),
                    ("match-summary", "Summary tab: date, venue, format and weather, with both teams’ line-ups", "Summary: venue, weather and both line-ups."),
                    ("match-report", "Match Report tab showing a written report headed “3rd XI Thump Ferntree Gully by 171 Runs”", "A match report, published to the game’s page."),
                ],
            },
            "stats": {
                "title": "Stats hub and player pages",
                "intro": "Every senior Saturday season since 1989/90, joined to Play Cricket’s scorecards: club records, an explorer, and a page for every player.",
                "folder": "tour",
                "columns": 2,
                "shots": [
                    ("stats-hub", "Player Stats header with a player search box and club totals for players, runs, wickets, hundreds and seasons", "The stats hub: search any player, with club-wide totals."),
                    ("stats-records", "Record Holders: career leaders for runs, wickets, games and not outs, with team and season pickers", "Career record holders, for all XIs or one."),
                    ("stats-seasons", "Best seasons: most runs and most wickets in a single season", "Best single seasons."),
                    ("stats-single", "Single-game records: highest scores, best bowling, partnerships, fastest fifties, most sixes and team totals", "Single-game records from the scorecard archive, including partnerships and fastest fifties."),
                    ("stats-explorer", "Explore every player: a sortable, filterable table of career figures with export", "The explorer: every player’s career or season figures, sortable, filterable and exportable."),
                    ("player-top", "Player page for Cooper Denny: photo, role, career span, headline numbers and the tab bar", "A player page (mine), opening on the headline figures."),
                    ("player-arc", "Season by season charts of runs, wickets and games, coloured by XI, above batting, bowling and fielding summaries", "Runs, wickets and games season by season, coloured by XI."),
                    ("player-form", "Recent form strip and a list of career milestones with dates", "Recent form and every milestone, dated."),
                    ("player-with", "Most played with and most played against lists, and games by XI", "Teammates and opponents they’ve played most."),
                    ("player-batting", "Batting tab: career batting figures and a bar chart of every innings", "Batting: every innings from the scorecards."),
                    ("player-bowling", "Bowling tab: career bowling figures and a chart of every spell", "Bowling: every spell."),
                    ("player-fielding", "Fielding tab: catches, run outs and stumpings by season", "Fielding, season by season."),
                    ("player-teammates", "Teammates tab: most games together and partnership records", "Teammates and partnerships."),
                    ("player-matches", "Matches tab: a match-by-match log with filters for XI and season", "Match by match, filterable by XI and season."),
                    ("player-seasons", "Seasons tab: a table of season-by-season figures", "Season by season."),
                    ("player-other", "Other tab: junior, veterans, midweek T20 and cup games from Play Cricket", "Games beyond the senior XIs: juniors, veterans, T20 and cups."),
                    ("compare", "Head to head page comparing Cooper Denny and Cody Morris: batting and bowling figures side by side as bars", "Any two players, head to head."),
                ],
            },
            "history": {
                "title": "Seasons, rivals and records",
                "intro": "The newest part of the site turns the archive into pages people browse for fun: every season, every opponent, every ground, and a quiz written from the club’s own numbers.",
                "folder": "tour",
                "columns": 2,
                "shots": [
                    ("season", "Season So Far page: a card per team with ladder position, record, form and next game", "The season so far, for every team."),
                    ("teams", "Our Teams page listing each side with its competition and next game", "Every team playing this season."),
                    ("team-1st-xi", "Eildon Park 1st XI page: ladder position, record and upcoming games", "A page per team, with a calendar to subscribe to."),
                    ("seasons", "Season by Season table: results, most runs and most wickets for each year", "Every season on record."),
                    ("season-recap", "2025/26 season recap with the leading run scorers and wicket takers", "A recap of each season."),
                    ("rivals", "Rivals table: played, won, lost and win rate against every club", "The record against every opponent."),
                    ("rival-knoxfield", "Eildon Park v Knoxfield page: played, won, lost, win rate and standout games", "One rivalry in full."),
                    ("grounds", "Ground Records table: results, highest score and best bowling at each ground", "Records at every ground."),
                    ("ground-model", "Explore the Ground: an interactive 3D model of Eildon Park with labelled ovals, nets and clubrooms", "A 3D model of the ground, to drag around."),
                    ("thrillers", "Thrillers, Thrashings and Streaks: closest finishes, biggest wins and heaviest losses", "Closest finishes, biggest wins, heaviest losses."),
                    ("milestones", "Milestone Watch: cards showing how many runs or games each player needs", "Who is closing in on a milestone."),
                    ("on-this-day", "On 14 November: past five-wicket hauls and big scores made on that date", "Big days on any date in club history."),
                    ("quiz", "Panthers Quiz start page with Quick Ten and Today’s Ten rounds", "The Panthers Quiz, generated from the club’s stats."),
                    ("quiz-question", "A quiz question with four answers and a countdown", "Ten questions, against the clock."),
                ],
            },
            "club": {
                "title": "News and club pages",
                "intro": "The club’s front door: news, programs, the calendar, people, sponsors, governance and registration.",
                "folder": "tour",
                "columns": 2,
                "shots": [
                    ("news", "News and Articles listing with search, filters and article cards", "News, searchable and filterable."),
                    ("news-article", "A news article page with its cover image and headline", "A news article."),
                    ("events", "Club Events calendar month view with training, games and social events", "The events calendar, with Play Cricket games merged in."),
                    ("about", "About EPCC page with competition cards and section links", "About the club."),
                    ("about-facilities", "Our Facilities: photos of the ovals, nets and clubrooms", "Facilities."),
                    ("about-people", "Our People: committee and key contacts", "The people who run the club."),
                    ("about-life", "Life Members honour board", "The Life Members honour board."),
                    ("about-exec", "Club Executive honour board: office bearers by season", "Office bearers, season by season."),
                    ("about-teams", "Honour Teams: the Thirty Year Anniversary Team and Teams of the Decade", "Honour teams, picked by decade."),
                    ("contact-org", "Club organisation chart: executive, general committee and cricket operations", "The full organisation chart."),
                    ("sponsors", "Our Sponsors page opening with the Gold sponsor", "Sponsors, ordered by tier."),
                    ("sponsors-silver", "Silver and Bronze sponsor tiers with logos and descriptions", "Silver and Bronze tiers."),
                    ("sponsors-become", "Become a Sponsor section with benefits and an enquiry button", "The pitch to new sponsors."),
                    ("register", "Player Registration page with a link to PlayHQ", "Registration, handed off to PlayHQ."),
                    ("register-training", "Weekly training times for every program", "Training times for every program."),
                    ("register-faq", "Common questions: an FAQ about joining the club", "The FAQ, also published as structured data for search."),
                    ("juniors", "Junior Cricket page introducing Cricket Blast", "Junior pathway: Cricket Blast first."),
                    ("cricket-blast", "Cricket Blast page with registration and email buttons and an at-a-glance panel", "Cricket Blast, the entry-level program."),
                    ("juniors-comp", "Junior Competitive Cricket section with age groups and training", "Junior competitive teams."),
                    ("seniors", "Senior Cricket program page", "Senior cricket."),
                    ("smash", "Smash Series Cricket page for women and girls", "Smash Series for women and girls."),
                    ("womens", "Women’s and Girls’ Cricket page with a team photo and training times", "The women’s and girls’ program."),
                    ("veterans", "Veterans Cricket program page", "Veterans cricket."),
                    ("governance", "Governance page with the constitution", "Governance: the constitution first."),
                    ("governance-safety", "Child Safety and Member Protection documents with previews", "Child-safety and member-protection policies."),
                    ("apparel", "Club Apparel catalogue of playing and training gear", "The apparel catalogue."),
                    ("subscribe", "Join the Email List sign-up page", "A standalone sign-up page for social-media links."),
                    ("privacy", "Privacy Policy page", "A privacy policy covering what the site collects."),
                    ("llms", "The /llms.txt file in a browser: plain-text club facts for AI assistants", "/llms.txt: club facts and live fixtures in plain text for AI assistants."),
                ],
            },
            "phone": {
                "title": "On a phone",
                "intro": "Most visitors arrive from Instagram on a phone, so every screen is built for that first.",
                "folder": "tour",
                "columns": 3,
                "shots": [
                    ("phone-home", "Homepage on a phone with the hero and Register to play button", "Homepage."),
                    ("phone-menu", "Phone navigation menu open", "Navigation."),
                    ("phone-news", "News listing on a phone", "News."),
                    ("phone-fixtures", "Fixtures and results on a phone", "Fixtures."),
                    ("phone-match", "Match centre on a phone: banner, result and scorecard", "Match centre."),
                    ("phone-match-graphs", "Worm graph on a phone", "Match graphs."),
                    ("phone-stats", "Stats hub on a phone with player search and club totals", "Stats hub."),
                    ("phone-player", "Player page header on a phone", "Player page."),
                    ("phone-player-2", "Player page Overview tab with the career arc chart on a phone", "Career arc."),
                    ("phone-quiz", "Panthers Quiz on a phone with a Start a quick ten button", "The club quiz."),
                    ("phone-ground", "Interactive 3D model of the ground on a phone", "Explore the ground."),
                    ("phone-events", "Events calendar on a phone", "Calendar."),
                    ("phone-register", "Registration page on a phone", "Registration."),
                    ("phone-juniors", "Junior Cricket page on a phone", "Juniors."),
                    ("phone-about", "About page on a phone", "About."),
                    ("phone-sponsors", "Sponsors page on a phone", "Sponsors."),
                    ("phone-links", "The /links link-in-bio page: crest, socials and big buttons", "/links, the Instagram and TikTok bio page."),
                ],
            },
            "tv": {
                "title": "Clubroom TV",
                "intro": "<code>/tv</code> runs full screen on the TV in the clubrooms: a self-refreshing loop with a live clock, weather and a sponsor ticker.",
                "folder": "tour",
                "columns": 3,
                "shots": [
                    ("tv-sponsor", "TV slide spotlighting the Gold sponsor", "Gold sponsor spotlight."),
                    ("tv-silver", "TV slide for a Silver sponsor", "Silver sponsors."),
                    ("tv-seniors", "TV slide: upcoming senior games", "Upcoming senior games."),
                    ("tv-forecast", "TV slide: 7-day forecast at the ground", "7-day forecast at the ground."),
                    ("tv-quiz", "TV slide: a Panthers Quiz question with four answers", "A quiz question…"),
                    ("tv-quiz-answer", "TV slide: the same quiz question with the right answer in green", "…and its answer."),
                    ("tv-news", "TV slide: latest news with a QR code", "Latest news, with a QR code."),
                    ("tv-roundup-1st", "TV slide: 1st XI round-up with scorecard and ladder", "Team round-up: result and ladder."),
                    ("tv-roundup-t20", "TV slide: T20 XI round-up", "T20 round-up."),
                    ("tv-roundup-fast9s", "TV slide: Fast 9s round-up", "Junior round-up."),
                    ("tv-roundup-u14", "TV slide: Under 14 round-up", "Under 14 round-up."),
                    ("tv-roundup-vets", "TV slide: Veterans round-up", "Veterans round-up."),
                    ("tv-leaders", "TV slide: season leaders for the senior XIs", "Season leaders."),
                    ("tv-leaders-2", "TV slide: season leaders for T20 and junior teams", "Season leaders, every team."),
                    ("tv-records-team", "TV slide: all-time records by team", "All-time records by team."),
                    ("tv-records-club", "TV slide: club record holders with career averages", "Club record holders."),
                    ("tv-milestones", "TV slide: Senior Milestone Watch, runs and games to go", "Milestone watch."),
                    ("tv-committee", "TV slide: club committee", "The committee."),
                    ("tv-general-committee", "TV slide: general committee and their roles", "The general committee."),
                    ("tv-operations", "TV slide: cricket operations roles", "Cricket operations."),
                    ("tv-socials", "TV slide: the club’s social accounts", "Socials."),
                    ("tv-mailing-list", "TV slide: join the mailing list, with a QR code", "Mailing-list QR code."),
                    ("tv-review", "TV slide: leave a Google review, with a QR code", "Google review QR code."),
                    ("tv-join", "TV slide: Join the Panthers, with a registration QR code", "Registration QR code."),
                ],
            },
            "email": {
                "title": "Emails",
                "intro": "Table-based HTML templates that render the same in Gmail, Outlook and Apple Mail, shown here with the repository’s sample content.",
                "folder": "tour",
                "columns": 3,
                "shots": [
                    ("email-news", "News email: masthead, headline, image, excerpt, sponsor strip and committee footer", "A news post email."),
                    ("email-match-report", "Match report email with a link to the full write-up", "A match report email."),
                    ("email-flyer", "Flyer email: a full-width poster image and a call to action", "A flyer email."),
                    ("email-welcome", "Welcome email for new subscribers", "The welcome email for new sign-ups."),
                ],
            },
        },
        "charts": {
            "commits": {
                "title": "Commits to the site’s main branch, by month (2026)",
                "caption": "531 commits from 22 March to 16 November 2026, merge commits included. The peaks are the Play Cricket integration and email platform (July–August) and the highlights editor, live stats and clubroom TV (October). November is a part month.",
                "unit": "commits",
                "bars": [("Mar", 65), ("Apr", 15), ("May", 40), ("Jun", 13), ("Jul", 143), ("Aug", 109), ("Sep", 20), ("Oct", 90), ("Nov", 36)],
            },
        },
        "body": """
<h2 id="brief">The brief</h2>
<p>Eildon Park is a community club in Rowville, in Melbourne’s south-east, with senior, veteran, junior and women’s teams. In early 2026 it had Facebook, Instagram and a dormant Team App page: nobody searching for a club would find it, sponsors had nothing to be shown on, and match reports were gone from the feed within a week.</p>
<p>I made the case to the committee for a site the club owns and built a working prototype in the first ten days. The alternatives were a site builder at $360–$420 a year, or $2,000+ up front for an agency. This runs on free hosting, with the domain the only fixed cost, and is documented well enough that it doesn’t depend on me.</p>

<h2 id="tour">What’s on it</h2>
<p>The highlights are below. The <a href="#feature-tour">feature tour</a> at the end of the page has every public screen: 124 screenshots of the site, the clubroom TV and the emails.</p>
<div class="cd-gallery cd-gallery--2">
  <figure class="cd-figure">
    <img src="player-profile.webp" width="1600" height="950" loading="lazy" alt="Player page for Cooper Denny: 111 games, 1,451 runs, 118 wickets, and tabs for batting, bowling, fielding, teammates, matches and seasons">
    <figcaption>A player page (mine): career figures and seven tabs of detail. Every player has one.</figcaption>
  </figure>
  <figure class="cd-figure">
    <img src="phone-views.webp" width="1600" height="1125" loading="lazy" alt="Three phone screenshots of epcc.org.au: the homepage with a Register to play button, a match centre showing Eildon Park 1st XI 5/178 beating Knoxfield 174, and the stats hub showing 819 players, 321,917 runs and 15,709 wickets over 37 seasons">
    <figcaption>Built for the phone first: homepage, a match centre, and the stats hub (819 players, 321,917 runs, 15,709 wickets in January 2027).</figcaption>
  </figure>
    <figure class="cd-figure">
      <img src="match-centre-worm.webp" width="1600" height="788" loading="lazy" alt="Match centre worm graph comparing both teams' runs by over, with wickets marked">
      <figcaption>Match centre: worm, Manhattan and run-rate graphs from Play Cricket’s ball-by-ball data.</figcaption>
    </figure>
  <figure class="cd-figure">
    <img src="clubroom-tv.webp" width="1600" height="902" loading="lazy" alt="Four slides from the clubroom TV: a 1st XI round-up with scorecard and ladder, upcoming senior games, players closing in on milestones, and a 7-day forecast">
    <figcaption>The clubroom TV at <code>/tv</code>: a self-refreshing slideshow on the TV in the clubrooms.</figcaption>
  </figure>
</div>
<ul>
  <li><strong>Stats hub</strong>: club totals, record holders, an explorer of every career and season, and a page per player with match-by-match deep dives (every innings and spell, worms, dismissals, partnerships, teammates, milestones).</li>
  <li><strong>Seasons, rivals and records</strong>: a page per season, opponent and ground, milestones to watch, on this day, and a quiz generated from the club’s own stats.</li>
  <li><strong>Match centre</strong> for every game: scorecard, ball-by-ball, highlight clips, graphs, weather, line-ups and the match report.</li>
  <li><strong>Admin portal</strong>, invite-only with three roles: news with scheduled publishing, match reports, the events calendar, player profiles, and a mailing list with segments and PlayHQ registration imports.</li>
  <li><strong>Email platform</strong> on Amazon SES: branded News and Flyer templates, segment-targeted and scheduled sends, inbox previews, self-service unsubscribe, sent history.</li>
  <li><strong>Highlights editor</strong>: cuts branded highlights videos from a match’s Play Cricket clips, in landscape or as a 9:16 reel for TikTok and Instagram, and renders the MP4 <strong>entirely in the browser</strong>.</li>
  <li><strong>Built for AI search</strong>: one schema.org entity across every page, <code>/llms.txt</code> rebuilt every 30 minutes with live fixtures and results, and a public MCP server, so Claude or ChatGPT can answer questions about the club with live data.</li>
</ul>

<h2 id="architecture">Architecture</h2>
<p>One Next.js app on Netlify, serving cached public pages, the admin portal and a few API routes, in front of Supabase and four outside services. The rule that makes it hold together: <strong>only <code>lib/</code> talks to the outside world</strong>, and pages and components never do.</p>
<div class="cd-arch" role="group" aria-label="System map">
  <section class="cd-arch__lane">
    <h3>Who uses it</h3>
    <ul class="cd-arch__nodes">
      <li><strong>Visitors</strong> Players, parents, sponsors, recruits</li>
      <li><strong>Committee</strong> Admins in the portal</li>
      <li><strong>Clubroom TV</strong> A browser on the wall</li>
      <li><strong>AI assistants</strong> Claude, ChatGPT via MCP</li>
    </ul>
  </section>
  <section class="cd-arch__lane cd-arch__lane--core">
    <h3>Netlify · Next.js 14</h3>
    <ul class="cd-arch__nodes">
      <li><strong>CDN cache</strong> Public pages are static (ISR) and refresh in the background, every 5 min to hourly</li>
      <li><strong>Server Actions</strong> Every write, one module per domain, each checking the admin first</li>
      <li><strong>API routes</strong> Search, uploads, stats rows, <code>/api/mcp</code></li>
      <li><strong>Scheduled function</strong> Every 10 min: resumes due email sends</li>
    </ul>
  </section>
  <section class="cd-arch__lane">
    <h3>Data &amp; services</h3>
    <ul class="cd-arch__nodes">
      <li><strong>Supabase</strong> Postgres, Auth, Storage; row-level security on every table</li>
      <li><strong>Play Cricket</strong> Unofficial API: fixtures, scorecards, ball-by-ball, clips</li>
      <li><strong>Stats archive</strong> 4,800 player-season rows since 1989/90, in the repo</li>
      <li><strong>Amazon SES · Open-Meteo</strong> Email; weather</li>
    </ul>
  </section>
</div>

<h2 id="data">The data</h2>
<p>The hard part wasn’t the website. It was the data. The club’s history came from records spanning nearly four decades, in inconsistent formats. Three sources now feed one model, so every number on the site is <strong>derived</strong>, never typed in:</p>
<ul>
  <li><strong>The archive</strong>: a cleaned player-season table of every senior Saturday season from 1989/90 to 2025/26 (4,800 rows: runs, wickets, averages, hundreds, five-fors). Names are normalised to one form per person, and overs are kept in cricket notation (<code>120.3</code> is 120 overs and 3 balls), not decimals.</li>
  <li><strong>Scorecards</strong>: 1,100+ Play Cricket scorecards since 2009/10, built into match-level archives that power single-game records (highest scores, best bowling, partnerships, fastest fifties), each player’s match-by-match tab, and an “On this day” feed of 1,600+ fifties, hundreds and four-wicket hauls.</li>
  <li><strong>Live data</strong>: from 2026/27 the senior XIs’ figures come straight from Play Cricket, refreshed hourly. A name map links Play Cricket IDs to archive names where they differ, and an archive row for a live season overrides Play Cricket’s figures, so a scoring error can be corrected without touching code.</li>
</ul>
<p>Adding a season takes no work at all: the leaderboards, profiles and records follow the games.</p>

<h2 id="decisions">Decisions that hold it up</h2>
<p>Each load-bearing choice is written down as an architecture decision record: the context that forced it, the decision, and what it costs. Open any of these six:</p>
<div class="cd-folds">
  <details class="cd-fold">
    <summary><h3>Public pages are static</h3> <span class="cd-fold__note">Performance</span></summary>
    <p><span class="cd-card__k">Why</span>The homepage once took 1.7–3.5 s to first byte, because one Supabase client read cookies, which silently makes a whole route render per request.</p>
    <p><span class="cd-card__k">Cost</span>Data can be up to one cache window old, so every write refreshes exactly the pages it changes.</p>
  </details>
  <details class="cd-fold">
    <summary><h3>The unofficial API fails soft</h3> <span class="cd-fold__note">Reliability</span></summary>
    <p><span class="cd-card__k">Why</span>Play Cricket’s API is reverse-engineered, with no documentation or SLA, and endpoints that disagree on shape.</p>
    <p><span class="cd-card__k">Cost</span>In an outage a section renders empty, never a broken page. New fields are checked against live responses before they’re used.</p>
  </details>
  <details class="cd-fold">
    <summary><h3>Invite-only, checked twice</h3> <span class="cd-fold__note">Security</span></summary>
    <p><span class="cd-card__k">Why</span>The site holds a mailing list of members’ and parents’ emails. A login only proves someone has an account.</p>
    <p><span class="cd-card__k">Cost</span>Every Server Action checks the admin’s role, and every database policy checks it again. Personal data has no public read path.</p>
  </details>
  <details class="cd-fold">
    <summary><h3>Sends are resumable batches</h3> <span class="cd-fold__note">Email</span></summary>
    <p><span class="cd-card__k">Why</span>400+ recipients at SES’s 14 a second outlasts a serverless function. A killed send once left no record of who was missed.</p>
    <p><span class="cd-card__k">Cost</span>At most one batch of 60 can be duplicated if a process dies mid-batch.</p>
  </details>
  <details class="cd-fold">
    <summary><h3>Archive plus live, one model</h3> <span class="cd-fold__note">Data</span></summary>
    <p><span class="cd-card__k">Why</span>Thirty-six seasons predate Play Cricket’s data, and Play Cricket’s own figures are sometimes wrong.</p>
    <p><span class="cd-card__k">Cost</span>Two sources to reconcile, by a name map and an explicit override rule rather than by hand.</p>
  </details>
  <details class="cd-fold">
    <summary><h3>An MCP server, hand-written</h3> <span class="cd-fold__note">AI</span></summary>
    <p><span class="cd-card__k">Why</span>Assistants answer from whatever page they happen to fetch, which can’t answer “how many runs has X made?” for 800+ players.</p>
    <p><span class="cd-card__k">Cost</span>About 100 lines, no dependency, checked against the official SDK client. Read-only and public data only, so it needs no auth.</p>
  </details>
</div>

<h2 id="problems">Hard problems</h2>
<p>The bugs worth telling are the ones that changed how the system is built. Three of them:</p>
<div class="cd-folds">
  <details class="cd-fold">
    <summary><h3>Middleware doesn’t protect Server Actions</h3> <span class="cd-fold__note">Security</span></summary>
    <p>Next.js makes every export of a <code>'use server'</code> module callable from any page that imports one of them, so an admin-only write behind a protected route isn’t protected at all. I closed it by checking the admin at the top of every action and on uploads, split the actions into one module per domain, and made “every action starts with an auth check” the first rule in the rulebook, with row-level security in Postgres as the backstop.</p>
  </details>
  <details class="cd-fold">
    <summary><h3>A rendering bug only production could see</h3> <span class="cd-fold__note">In-browser video</span></summary>
    <p>The highlights editor renders MP4s in the browser: hls.js streams each clip into a hidden video element, frames go through WebCodecs’ <code>VideoEncoder</code> into <code>mp4-muxer</code>, and the animated intros are rasterised through SVG <code>&lt;foreignObject&gt;</code>. On the live site, every intro frame failed with “The source image cannot be decoded”. The cause: production’s minified CSS writes font variables in double quotes, which cut an inline <code>style=""</code> attribute short. Development CSS uses single quotes, so it never showed up locally. Moving the declarations into a <code>&lt;style&gt;</code> block fixed it. The same feature also taught me that the muxer rejects every chunk unless the first frame sits at timestamp exactly zero.</p>
  </details>
  <details class="cd-fold">
    <summary><h3>Dates that lie about their time zone</h3> <span class="cd-fold__note">Data</span></summary>
    <p>Older Play Cricket records store local Melbourne times labelled <code>+00:00</code>, and Netlify runs in UTC, so a naive conversion puts games on the wrong day. Play Cricket dates are now read exactly as written, club-side dates go through one Melbourne time-zone module, and the single-match endpoint, which isn’t shaped like the team list, has its quirks recorded where the next change will see them.</p>
  </details>
</div>

<h2 id="workflow">How I build it</h2>
<p>I’m the only person working on it, and Claude Code is my primary development tool: <strong>in the first eight months, 277 of 531 commits were written by Claude Code sessions</strong>, and none reach the live site without a pull request I review. My job is product owner, architect, reviewer and the person who knows the cricket data. The system that keeps that fast <em>and</em> safe is mostly writing:</p>
<ul>
  <li><strong>A rulebook, not a wiki.</strong> <code>CLAUDE.md</code> holds the non-negotiable rules, each one there because breaking it caused, or would cause, an outage, a security hole or silent data loss, and each linked to the doc that explains it.</li>
  <li><strong>Decisions on record.</strong> Architecture decision records (eleven by November 2026), so a later change can’t quietly undo what an earlier one was protecting.</li>
  <li><strong>Docs ship with the code.</strong> 40+ Markdown documents (architecture, features, runbooks, a design system, a security model), updated in the same pull request as the change they describe.</li>
  <li><strong>Repeatable jobs as skills.</strong> A custom Claude Code skill writes a match report from a game’s Play Cricket scorecard, with season context from both teams’ earlier rounds, and publishes it to the database.</li>
</ul>

<h2 id="iterating">Still iterating</h2>
<p>In the first eight months, something shipped in 29 of 35 weeks. The busy months line up with the cricket calendar: the platform work before the season, the match-day features once games started.</p>
<!-- cd:chart:commits -->
<details class="cd-fold">
  <summary><h3>What shipped, month by month</h3></summary>
<ol class="cd-timeline">
  <li><span class="cd-timeline__when">March</span><h3>Prototype for the committee</h3><p>News, the first stats page, committee, sponsors, weather and a season countdown, in ten days.</p></li>
  <li><span class="cd-timeline__when">April – June</span><h3>Foundations</h3><p>SEO and analytics, a formal design system with tokens and primitives, governance documents, and the first <code>CLAUDE.md</code>.</p></li>
  <li><span class="cd-timeline__when">July – August</span><h3>Live cricket and the email platform</h3><p>Play Cricket integration (fixtures, ladders, scorecards, worm and Manhattan graphs, ball-by-ball, highlight clips), then subscriber imports, segments, scheduled sends, templates and unsubscribe.</p></li>
  <li><span class="cd-timeline__when">September – October</span><h3>The season starts</h3><p>The admin portal redesign, the highlights editor with in-browser MP4 export and reels, live player stats from Play Cricket, the redesigned stats hub, tiered sponsors and the clubroom TV.</p></li>
  <li><span class="cd-timeline__when">November</span><h3>Hardening and AI discoverability</h3><p>Admin actions split by domain, the documentation restructured around eleven ADRs, then <code>/llms.txt</code>, a club FAQ, one structured-data entity and the public MCP server.</p></li>
  <li class="cd-timeline__now"><span class="cd-timeline__when">Since</span><h3>The same loop</h3><p>Fixes and features through each season, every one through a pull request, and every lesson into the rulebook.</p></li>
</ol>
</details>

<h2 id="feature-tour">Feature tour</h2>
<p>Every part of the public site, screen by screen. Open a group to see its screenshots. Public pages were captured from the live site in January 2027. The admin portal is invite-only, so it isn’t shown. Emails use the repository’s sample content. Select a screenshot for the full-size version.</p>
<!-- cd:gallery:home -->
<!-- cd:gallery:match -->
<!-- cd:gallery:stats -->
<!-- cd:gallery:history -->
<!-- cd:gallery:club -->
<!-- cd:gallery:phone -->
<!-- cd:gallery:tv -->
<!-- cd:gallery:email -->
""",
    },
    "cricket-stats-hub": {
        "description": "An R function by Cooper Denny that extracts Cricsheet’s ball-by-ball files and cleans them into batting, bowling and match tables for 40+ cricket competitions.",
        "lede": "One R function that downloads raw ball-by-ball cricket data and returns clean batting, bowling or match tables for 40+ men’s and women’s competitions. Most of the work is in the cleaning: making the numbers agree with the scorecard.",
        "stack": ["R", "tidyverse", "cricketdata", "Data cleaning"],
        "actions": [
            {"label": "Find a record", "href": "/projects/cricket-stats-hub/records/", "icon": "arrowRight"},
            {"label": "Code on GitHub", "href": "https://github.com/CooperDenny/CricketStatsHub", "icon": "external"},
        ],
        "glance": {
            "question": "How do you turn a file with one row per ball into batting and bowling figures you can trust?",
            "did": [
                "Wrote <code>fetch_cricket_data()</code>, one function for every competition, replacing a separate download script for each category.",
                "Turned the scorecard conventions into code: who batted, who was out, which wickets and runs belong to the bowler, and what a super over counts towards.",
                "Wrote a reader for Cricsheet’s match files, because the package I relied on fails on the current ones.",
                "Checked the output against itself: batting runs plus extras equal the team total in every Big Bash and Women’s Big Bash innings tested.",
            ],
            "metrics": [
                ("40+", "Competitions, men’s and women’s"),
                ("4", "Tables: ball by ball, batting, bowling, matches"),
                ("2,363", "Innings reconciled to the team total"),
            ],
        },
        "toc": [
            ("How it works", "pipeline", True),
            ("Extraction", "extraction", False),
            ("Cleaning", "cleaning", False),
            ("Checking", "checking", False),
            ("What it powers", "records", False),
            ("Using it", "usage", False),
        ],
        "body": """
<h2 id="pipeline">How it works</h2>
<ol class="cd-flow">
  <li>
    <h3>Extract</h3>
    <p>Download the competition’s files from <a href="https://cricsheet.org" target="_blank" rel="noopener noreferrer">Cricsheet</a></p>
    <ul><li>Ball-by-ball file: one row per delivery</li><li>Match files: one per game</li></ul>
  </li>
  <li>
    <h3>Clean</h3>
    <p>Fix what the raw files leave ambiguous</p>
    <ul><li>Empty text that isn’t missing</li><li>Super overs</li><li>Columns some competitions lack</li></ul>
  </li>
  <li>
    <h3>Apply the rules</h3>
    <p>Group deliveries into innings, by the Laws</p>
    <ul><li>Who batted and who was out</li><li>Runs and wickets charged to the bowler</li></ul>
  </li>
  <li>
    <h3>Return</h3>
    <p>One tidy table, whichever you ask for</p>
    <ul><li>Ball by ball</li><li>Batting per innings</li><li>Bowling per innings</li><li>Matches</li></ul>
  </li>
</ol>

<h2 id="extraction">Extraction</h2>
<p>Cricsheet publishes free, structured data for international and domestic cricket. Each competition has a short code, such as <code>bbl</code> or <code>ipl</code>, and the function takes that code, the table you want and a gender.</p>
<ul>
  <li><strong>Ball by ball</strong> comes through the <code>cricketdata</code> R package. Batting and bowling are both built from it.</li>
  <li><strong>Matches</strong> needed their own reader. Cricsheet added a <code>match_id</code> row to its files, which collides with the one <code>cricketdata</code> 0.3.0 adds and stops it loading. Mine downloads the zip to a temporary folder, reads every match’s file, whose rows run from three to five fields, and pivots them into one row per match.</li>
  <li><strong>Nothing is saved to disk.</strong> The first version, in 2024, kept a folder of CSVs in the repository that had to be refreshed by hand. Now every call fetches the current data.</li>
</ul>

<h2 id="cleaning">Cleaning</h2>
<p>A ball-by-ball file doesn’t say what a batter averaged or how many wickets a bowler took. Each of those follows conventions a scorer knows and the data doesn’t spell out.</p>
<div class="cd-table" role="region" aria-label="Cleaning rules" tabindex="0">
<table>
  <thead><tr><th scope="col">In the raw data</th><th scope="col">What the function does</th></tr></thead>
  <tbody>
    <tr><th scope="row">“No dismissal” is empty text, not a missing value</th><td>Treats both as no dismissal, so an ordinary ball isn’t counted as a wicket</td></tr>
    <tr><th scope="row">A batter can be out without facing a ball</th><td>Lists everyone who came to the crease, at either end, and looks for run outs at both</td></tr>
    <tr><th scope="row">Retired hurt is recorded like a dismissal</th><td>Counts it as not out; retired out is out</td></tr>
    <tr><th scope="row">A wicket isn’t always the bowler’s</th><td>Credits only bowled, caught, caught and bowled, lbw, stumped and hit wicket</td></tr>
    <tr><th scope="row">Wides and no-balls are rows too</th><td>Leaves wides out of balls faced, both out of the bowler’s overs, and charges their runs to the bowler</td></tr>
    <tr><th scope="row">Byes and leg byes add to the total</th><td>Keeps them out of the bowler’s figures</td></tr>
    <tr><th scope="row">Four runs isn’t always a boundary</th><td>Leaves out fours that were all run</td></tr>
    <tr><th scope="row">A super over looks like a third innings</th><td>Drops it from player figures, except in multi-day cricket, where a third innings is real</td></tr>
    <tr><th scope="row">A tie can still have a winner</th><td>Records the super-over winner and flags how the match was won</td></tr>
  </tbody>
</table>
</div>

<h2 id="checking">Checking</h2>
<p><strong>One bowler had 271 wickets in 12 innings.</strong> That was an earlier version’s answer for the 2025/26 Big Bash; the real figure was 19. Cricsheet stores “nobody was out” as empty text, and the code only checked for missing values, so nearly every ball counted as a wicket. The same review found 274 run outs at the non-striker’s end recorded as not out.</p>
<p>So the output is now tested against the game itself, across 1,318 Big Bash and 1,045 Women’s Big Bash innings:</p>
<ul>
  <li>batting runs plus extras equal the team total in every innings;</li>
  <li>batters marked out equal the dismissals recorded.</li>
</ul>
<p>Cricsheet doesn’t cover every match, so some are missing. I fixed and tested this version with Claude Code.</p>

<h2 id="records">What it powers</h2>
<p>The <a href="/projects/cricket-stats-hub/records/">cricket records finder</a> answers two-part questions, such as which batters averaging 50 or more in Tests have the best strike rate in Australia. The data is stored one innings at a time, so the page can add up any mix of filters in the browser.</p>
<p>Three things took the most care:</p>
<ul>
  <li><strong>Places.</strong> Cricsheet gives a city but no country, and grounds change names. I mapped every ground by hand, and the script stops if a new one appears. It caught that four early South African Tests were played at Lord’s in Durban, not London.</li>
  <li><strong>History.</strong> Cricsheet’s Tests start in December 2001. Earlier ones come from <a href="https://huggingface.co/datasets/bhuvaneshprasad/test-cricket-dataset-1877-2014" target="_blank" rel="noopener noreferrer">a public dataset of ESPNcricinfo scorecards</a>, which I checked against Cricsheet on the 786 Tests in both: 28,640 of 28,641 batting innings agree.</li>
  <li><strong>Missing balls.</strong> Old scorecards often leave out balls faced. Those innings count towards an average but not a strike rate, and a player with too many of them gets no strike rate at all.</li>
</ul>

<h2 id="usage">Using it</h2>
<pre tabindex="0"><code>source("fetch_cricket_data.R")

# Batting, one row per batter per innings
fetch_cricket_data("bbl", type = "batting")

# Bowling in men's T20 internationals
fetch_cricket_data("t20s", type = "bowling", gender = "male")

# Every ball of the IPL
fetch_cricket_data("ipl", type = "bbb")

# One row per match; women-only competitions need no gender
fetch_cricket_data("wbb", type = "match")</code></pre>
""",
    },
    "melbourne-pedestrian-counting": {
        "description": "A static Power BI dashboard by Cooper Denny on hourly pedestrian counts from about 100 City of Melbourne sensors, January 2010 to October 2024, built to keep developing data visualisation skills.",
        "lede": "A static dashboard I created to keep building my data visualisation skills in Power BI. It covers the City of Melbourne’s pedestrian sensors (hourly counts from about 100 locations, January 2010 to October 2024) and shows how foot traffic shifts by hour, weekday and year. The data doesn’t refresh; the filters still work.",
        "stack": ["Python", "Jupyter", "Power BI", "DAX"],
        "actions": [
            {"label": "Open dashboard full screen", "href": "https://app.powerbi.com/view?r=eyJrIjoiMTdlMDVjYTItODBmMC00ZWQxLWFhNmItYzQ3NzMxYzlmNzJmIiwidCI6ImI2YTFjNzYxLWMxN2YtNDg5OC04MGM5LTQ4YzNhZDg5MTE0ZSJ9&pageName=61de34a7e603f2eee3b6", "icon": "external"},
            {"label": "Python notebook on GitHub", "href": "https://github.com/CooperDenny/MelbournePedestrianCountingSystem", "icon": "external"},
        ],
        "glance": {
            "question": "When and where is Melbourne’s CBD busiest, and how has that pattern changed over the years?",
            "did": [
                "Wrote a Python notebook that builds the URL for every yearly and monthly file, downloads and cleans almost 15 years of data, checks for missing dates, and reshapes it into one long table of hourly counts per sensor.",
                "Built DAX measures for 4-week and 52-week rolling averages to separate trend from weekly noise.",
                "Geocoded every sensor by hand from Google Maps so the dashboard can map them, with slicers for sensor, day of week, weekday/weekend and year.",
            ],
            "metrics": [("~100", "Sensors across the city"), ("Hourly", "Count granularity"), ("2010–24", "January 2010 to October 2024"), ("4 &amp; 52 wk", "Rolling averages")],
        },
        "body": """
<h2>The dashboard</h2>
<figure class="cd-figure">
  <a class="cd-figure__zoom" href="https://app.powerbi.com/view?r=eyJrIjoiMTdlMDVjYTItODBmMC00ZWQxLWFhNmItYzQ3NzMxYzlmNzJmIiwidCI6ImI2YTFjNzYxLWMxN2YtNDg5OC04MGM5LTQ4YzNhZDg5MTE0ZSJ9&amp;pageName=61de34a7e603f2eee3b6" target="_blank" rel="noopener noreferrer"><img src="/images/projects/pedestrians.webp" width="960" height="540" loading="lazy" decoding="async" alt="The dashboard: a map of Melbourne’s pedestrian sensors beside charts of average hourly counts by hour, weekday and year. Opens full screen."></a>
  <figcaption>On a phone, it’s easiest full screen and rotated to landscape.</figcaption>
</figure>
<details class="cd-fold">
  <summary><h3>Use it on this page</h3> <span class="cd-fold__note">Loads Power BI, about 6 MB</span></summary>
  <div class="cd-embed">
  <iframe title="Melbourne pedestrian traffic dashboard (Power BI)" loading="lazy" allowfullscreen
    src="https://app.powerbi.com/view?r=eyJrIjoiMTdlMDVjYTItODBmMC00ZWQxLWFhNmItYzQ3NzMxYzlmNzJmIiwidCI6ImI2YTFjNzYxLWMxN2YtNDg5OC04MGM5LTQ4YzNhZDg5MTE0ZSJ9&amp;pageName=61de34a7e603f2eee3b6"></iframe>
</div>
</details>

<h3>Two pages</h3>
<ul>
  <li><strong>Daily pedestrian count</strong>: total daily foot traffic across whichever sensors you select, with rolling averages to show the trend.</li>
  <li><strong>Pedestrian count summary</strong>: average traffic by hour of day, broken down by day of week, weekday vs weekend, and year.</li>
</ul>

<h2>Data and preparation</h2>
<p>The data is the City of Melbourne’s <a href="https://pedestrian.melbourne.vic.gov.au" target="_blank" rel="noopener noreferrer">Pedestrian Counting System</a>: hourly counts from sensors across the CBD, from January 2010 to October 2024.</p>
<ul>
  <li><strong>Python (pandas)</strong>: the City publishes one file per year to 2012 and one per month after that, so the notebook constructs each URL, downloads and cleans every file, checks for missing dates, combines date and hour into a timestamp, and melts the wide sensor columns into one long table. The <a href="https://github.com/CooperDenny/MelbournePedestrianCountingSystem" target="_blank" rel="noopener noreferrer">Jupyter notebook is on GitHub</a>.</li>
  <li><strong>DAX measures</strong> add 4-week and 52-week rolling averages, so seasonal swings and long-term shifts are visible at a glance.</li>
  <li><strong>Geospatial</strong>: the source has no coordinates, so I located each sensor in Google Maps and joined latitude and longitude onto the table. They drive the map, and a slicer isolates any one of the ~100 sensors.</li>
</ul>
""",
    },
    "victorian-property-prices-dashboard": {
        "description": "A static Power BI dashboard by Cooper Denny on 944 Victorian property sales from October and November 2018, built to keep developing data visualisation skills.",
        "lede": "A static dashboard I created to keep building my data visualisation skills in Power BI. It covers 944 Victorian property sales from 26 October to 6 November 2018: compare median prices by region, suburb and property type, and see the sales on a map. The data doesn’t refresh; the filters still work.",
        "stack": ["Power BI", "Power Query", "DAX"],
        "actions": [
            {"label": "Open dashboard full screen", "href": "https://app.powerbi.com/view?r=eyJrIjoiMmM1YmQwNzMtMzkwOS00NWYxLWJlZDItZTAzOWZiMTQ0MmFkIiwidCI6ImI2YTFjNzYxLWMxN2YtNDg5OC04MGM5LTQ4YzNhZDg5MTE0ZSJ9", "icon": "external"},
        ],
        "glance": {
            "question": "How did property prices differ across Victoria’s regions and suburbs over two weeks in late 2018?",
            "did": [
                "Cleaned a Kaggle dataset of Victorian property sales in Power Query: removed irrelevant rows, fixed data errors, and reshaped columns for geographic analysis.",
                "Wrote a DAX measure for median sale price.",
                "Built a map of sold properties with slicers for region, suburb and property attributes.",
            ],
            "outcome": "A one-page dashboard where anyone can filter from the whole state down to a single suburb and see its sales and median price in a few clicks.",
        },
        "body": """
<h2>The dashboard</h2>
<figure class="cd-figure">
  <a class="cd-figure__zoom" href="https://app.powerbi.com/view?r=eyJrIjoiMmM1YmQwNzMtMzkwOS00NWYxLWJlZDItZTAzOWZiMTQ0MmFkIiwidCI6ImI2YTFjNzYxLWMxN2YtNDg5OC04MGM5LTQ4YzNhZDg5MTE0ZSJ9" target="_blank" rel="noopener noreferrer"><img src="/images/projects/property.webp" width="960" height="540" loading="lazy" decoding="async" alt="The dashboard: 944 properties sold at a $651K median, with a sales table and a map of Victoria. Opens full screen."></a>
  <figcaption>On a phone, it’s easiest full screen and rotated to landscape.</figcaption>
</figure>
<details class="cd-fold">
  <summary><h3>Use it on this page</h3> <span class="cd-fold__note">Loads Power BI, about 6 MB</span></summary>
  <div class="cd-embed">
  <iframe title="Victorian property prices dashboard (Power BI)" loading="lazy" allowfullscreen
    src="https://app.powerbi.com/view?r=eyJrIjoiMmM1YmQwNzMtMzkwOS00NWYxLWJlZDItZTAzOWZiMTQ0MmFkIiwidCI6ImI2YTFjNzYxLWMxN2YtNDg5OC04MGM5LTQ4YzNhZDg5MTE0ZSJ9"></iframe>
</div>
</details>

<h3>What you can do with it</h3>
<ul>
  <li><strong>Map</strong>: every sold property plotted across Victoria.</li>
  <li><strong>Filter</strong> by region, suburb and property attributes with slicers.</li>
  <li><strong>Compare</strong> prices, locations and key attributes in interactive tables.</li>
  <li><strong>See the median price</strong> update as you filter.</li>
</ul>

<h2>Data and preparation</h2>
<p>The source is a Kaggle dataset of Victorian property sales, with location, price, property type and sale date for each sale. Preparation was done entirely in Power BI:</p>
<ul>
  <li><strong>Power Query</strong>: filtered out irrelevant entries, corrected data errors, and transformed columns to support geographic analysis.</li>
  <li><strong>DAX</strong>: calculated columns and a measure for median price.</li>
</ul>
""",
    },
}


BROWNLOW_NOTE = (
    "<strong>Why not accuracy?</strong> Game-level accuracy was about 93%, but roughly 93.5% of "
    "player-games poll zero votes, so a model that predicts nobody ever polls scores about the same. "
    "Per-class recall and season-level error are the meaningful measures."
)

REPORT_PAGES: dict[str, dict] = {
    "afl-brownlow-2026": {
        "description": "Year four of Cooper Denny’s AFL Brownlow Medal model: it picked Nick Daicos before the 2026 count and came within three votes of his record 47, in the first season umpires saw player statistics before voting.",
        "lede": "The fourth season of my Brownlow model. Before the count, it had <strong>Nick Daicos winning on 50 votes. He won with a record 47.</strong> It was the model’s best season, and the first in which umpires saw player statistics before voting.",
        "meta": "Trained on 2015–2025 · Predictions made August 2026 · Written in R",
        "stack": ["R", "ordinal (CLM)", "tidyverse", "caret", "DT"],
        "actions": [
            {"label": "Explore every predicted vote", "href": "/projects/afl-brownlow-2026/board/", "icon": "arrowRight"},
            {"label": "Code and data on GitHub", "href": "https://github.com/CooperDenny/AFLBrownlowPredictor/tree/main/2026", "icon": "external"},
            {"label": "See the 2025 model", "href": "/projects/afl-brownlow-2025/", "icon": "arrowRight"},
        ],
        "glance": {
            "question": "Can the same model call a count that hasn’t happened yet, and is it any better than copying the coaches’ votes?",
            "did": [
                "Retrained the same ordinal logistic regression on 2015–2025 and published a prediction for all 207 home-and-away games in August, weeks before the count.",
                "Scored it against the umpires’ votes once they were on AFL Tables, without changing the model.",
                "Tested it against a simple rule, giving 3-2-1 to the players with the most coaches’ votes, on every season since 2018.",
            ],
            "outcome": "The model beat the coaches’ votes in all nine seasons. But 2026’s jump isn’t all its own: the coaches’ votes also had their best year, which suggests that umpires with a stats sheet vote more like the statistics.",
            "metrics": [
                ("r = 0.944", "Predicted vs actual season tallies"),
                ("1.79", "Mean absolute error, votes per player"),
                ("71%", "Games where it found the 3-vote player (148 of 207)"),
                ("1st", "Where its top pick, Daicos, finished"),
            ],
            "note": "<strong>Why not accuracy?</strong> About 93.5% of player-games poll zero votes, so a model that predicts nobody ever polls already looks accurate. Per-class recall and season-level error are the meaningful measures.",
        },
        "toc": [
            ("All four seasons", "seasons", True),
            ("Introduction", "introduction", False),
            ("Data", "data-preparation", False),
            ("Model", "model-training", False),
            ("Testing", "model-testing", False),
            ("Season results", "season-votes", True),
            ("Against the coaches", "is-it-better-than-the-coaches", False),
            ("Why 2026 was better", "why-was-2026-so-much-better", False),
            ("Conclusion", "conclusion", False),
        ],
    },
    "afl-brownlow-2025": {
        "description": "Year three of Cooper Denny’s AFL Brownlow Medal model: trained on 2015–2024 and tested on the unseen 2025 season. It found the 3-vote player in 59% of games, and top pick Nick Daicos finished runner-up.",
        "lede": "The third season of my Brownlow model, retrained on 2015–2024 and scored on the unseen 2025 season. It found the 3-vote player in <strong>59% of games</strong>, more than in either earlier season, and its top pick, Nick Daicos, finished runner-up.",
        "meta": "Trained on 2015–2024 · Tested on 2025 · Written in R",
        "stack": ["R", "ordinal (CLM)", "tidyverse", "caret", "DT"],
        "actions": [
            {"label": "Code and data on GitHub", "href": "https://github.com/CooperDenny/AFLBrownlowPredictor/tree/main/2025", "icon": "external"},
            {"label": "See the 2026 model", "href": "/projects/afl-brownlow-2026/", "icon": "arrowRight"},
            {"label": "See the 2024 model", "href": "/projects/afl-brownlow-2024/", "icon": "arrowRight"},
        ],
        "glance": {
            "question": "Does the 2024 model, position variable and all, hold up when it’s retrained on one more season and pointed at a new year?",
            "did": [
                "Extended the player-game dataset to 2025 with my <a href=\"https://github.com/CooperDenny/AFLPlayerStats\" target=\"_blank\" rel=\"noopener noreferrer\">AFLPlayerStats</a> pipeline, which refreshes player, team and coaches-vote data from fitzRoy, afl.com.au, AFL Tables and the AFLCA each week.",
                "Retrained the same ordinal logistic regression (cumulative link model) on 2015–2024, with numeric features standardised on the training seasons only.",
                "Scored every 2025 home-and-away game, allocated 3-2-1 within each game, and compared the season leaderboard with the count.",
            ],
            "outcome": "Daicos topped the predicted leaderboard on 36 votes and polled 32 for second. Winner Matt Rowell (39) was predicted sixth on 25: his pressure and contested work shows up less in the box score, which points to the next feature to add.",
            "metrics": [
                ("r = 0.885", "Predicted vs actual season tallies"),
                ("2.23", "Mean absolute error, votes per player"),
                ("59%", "Games where it found the 3-vote player (120 of 205)"),
                ("2nd", "Where its top pick, Daicos, finished"),
            ],
            "note": BROWNLOW_NOTE,
        },
        "toc": [
            ("All four seasons", "seasons", True),
            ("Introduction", "introduction", False),
            ("Data", "data-preparation", False),
            ("Model", "model-training", False),
            ("Testing", "model-testing", False),
            ("Season results", "season-votes", True),
            ("Conclusion", "conclusion", False),
        ],
    },
    "afl-brownlow-2024": {
        "description": "Cooper Denny’s ordinal logistic regression for AFL Brownlow Medal votes, tested on the unseen 2024 season: r = 0.93 on season tallies, Cripps and Daicos called as the top two.",
        "lede": "An ordinal logistic regression that predicts every player’s 3-2-1 umpire votes, game by game. Trained on 2015–2023 and scored on the unseen 2024 season, it named <strong>Patrick Cripps and Nick Daicos as the top two, in order</strong>, and had Cripps breaking the all-time vote record.",
        "meta": "Trained on 2015–2023 · Tested on 2024 · Written in R",
        "stack": ["R", "ordinal (CLM)", "tidyverse", "DT", "Feature engineering"],
        "actions": [
            {"label": "Code and data on GitHub", "href": "https://github.com/CooperDenny/AFLBrownlowPredictor/tree/main/2024", "icon": "external"},
            {"label": "See the 2025 model", "href": "/projects/afl-brownlow-2025/", "icon": "arrowRight"},
            {"label": "See the 2023 model", "href": "/projects/afl-brownlow-2023/", "icon": "arrowRight"},
        ],
        "glance": {
            "question": "Brownlow votes are given by umpires, not by a formula. How much of who polls can player-game statistics explain?",
            "did": [
                "Built a player-game dataset from fitzRoy, afl.com.au, AFL Tables and the AFL Coaches Association, then engineered features such as ineffective disposals and prior-season polling.",
                "Fitted an ordinal logistic regression (cumulative link model) on 2015–2023 home-and-away games, adding <strong>player position</strong> after the 2023 model over-rated ruckmen.",
                "Turned vote probabilities into expected votes and allocated 3-2-1 within each game, just as the umpires do.",
            ],
            "metrics": [
                ("r = 0.93", "Predicted vs actual season tallies"),
                ("2.0", "Mean absolute error, votes per player"),
                ("56%", "Games where it found the 3-vote player, of 46"),
                ("Top 2", "Cripps &amp; Daicos, in the right order"),
            ],
            "note": BROWNLOW_NOTE,
        },
        "toc": [
            ("All four seasons", "seasons", True),
            ("Introduction", "introduction", False),
            ("Data", "data-preparation", False),
            ("Model", "model-training", False),
            ("Testing", "model-testing", False),
            ("Season results", "season-votes", True),
            ("Conclusion", "conclusion", False),
        ],
    },
    "afl-brownlow-2023": {
        "description": "Version one of Cooper Denny’s AFL Brownlow Medal prediction model: an ordinal logistic regression trained on 2015–2022 and tested on 2023.",
        "lede": "Version one of my Brownlow model: an ordinal logistic regression trained on 2015–2022 and tested on the unseen 2023 season. It didn’t pick the winner, Lachie Neale, but <strong>the real top three all finished inside its predicted top four</strong>.",
        "meta": "Trained on 2015–2022 · Tested on 2023 · Written in R",
        "stack": ["R", "ordinal (CLM)", "tidyverse", "DT"],
        "actions": [
            {"label": "Code and data on GitHub", "href": "https://github.com/CooperDenny/AFLBrownlowPredictor/tree/main/2023", "icon": "external"},
            {"label": "See the improved 2024 model", "href": "/projects/afl-brownlow-2024/", "icon": "arrowRight"},
        ],
        "glance": {
            "question": "Brownlow votes are given by umpires, not by a formula. How much of who polls can player-game statistics explain?",
            "did": [
                "Compiled a player-game dataset from fitzRoy, afl.com.au, AFL Tables and the AFL Coaches Association, and engineered features such as ineffective disposals and prior-season votes.",
                "Fitted an ordinal logistic regression (cumulative link model) on 2015–2022 home-and-away games.",
                "Allocated 3-2-1 within each game from expected votes and compared it with the umpires’ actual votes.",
            ],
            "outcome": "Ruckmen such as Max Gawn and Tim English came out well above what they actually polled. That finding drove the <strong>player position</strong> variable in the 2024 model, which scored 0.928 on its own unseen season, against 0.885 here.",
            "metrics": [
                ("r = 0.885", "Predicted vs actual season tallies"),
                ("2.17", "Mean absolute error, votes per player"),
                ("57%", "Games where it found the 3-vote player, of 46"),
                ("3 of 3", "Actual top three inside its predicted top four"),
            ],
            "note": BROWNLOW_NOTE,
        },
        "toc": [
            ("All four seasons", "seasons", True),
            ("Introduction", "introduction", False),
            ("Data", "data-preparation", False),
            ("Model", "model-training", False),
            ("Testing", "model-testing", False),
            ("Season results", "season-votes", True),
            ("Conclusion", "conclusion", False),
        ],
    },
    "h2h-arbitrage-finder": {
        "description": "An R pipeline by Cooper Denny that pulls live head-to-head odds from 13 Australian bookmakers via The Odds API and flags guaranteed-profit (arbitrage) markets.",
        "lede": "An R pipeline that pulls live head-to-head odds from 13 Australian bookmakers through The Odds API, adjusts for exchange commission, and flags any market where backing every outcome locks in a profit.",
        "meta": None,  # filled in from the report: "Snapshot: <date> · …"
        "stack": ["R", "REST API (The Odds API)", "oddsapiR", "tidyverse", "DT"],
        "actions": [
            {"label": "Jump to the results", "href": "#identifying-head-to-head-arbitrage-opportunities", "icon": "arrowRight"},
            {"label": "Download the R Markdown", "href": "H2H-Arbitrage-Finder.Rmd", "icon": "download", "download": True},
        ],
        "glance": {
            "question": "Bookmakers price the same game differently. How often do those gaps add up to a guaranteed profit, and how big is it?",
            "did": [
                "Queried every active sport through The Odds API and collected head-to-head odds from 13 Australian bookmakers.",
                "Kept the best price for each outcome, netted off Betfair commission, and converted lay odds to their back-bet equivalent.",
                "Summed the implied probabilities. Any market whose book adds up to under 100% is an arbitrage.",
            ],
            # metrics + note computed from the report data in arbitrage_facts()
        },
        "toc": [
            ("Calculator", "calculator", False),
            ("Introduction", "introduction", False),
            ("Collecting odds", "extracting-head-to-head-odds", False),
            ("Head-to-head results", "identifying-head-to-head-arbitrage-opportunities", True),
            ("Back/lay results", "identifying-back-and-lay-arbitrage-opportunities", False),
            ("Conclusion", "conclusion", False),
        ],
    },
}

# The cricket records finder, /projects/cricket-stats-hub/records/ (D52). Built by RecordsPage; not in projects.json,
# because it belongs to CricketStatsHub. The data and its caveats come from records/data/ (docs/project-pages.md).
RECORDS: dict = {
    "title": "Cricket records finder",
    "description": "Pick which players count, which matches to look at and what to rank them by. Men’s Tests since 1877, plus ODIs, T20Is, the Big Bash and the IPL, by Cooper Denny.",
    "lede": "Choose who counts, which matches to look at and what to rank them by. It covers men’s Tests since 1877, plus ODIs, T20Is, the Big Bash and the IPL.",
    "stack": ["R", "tidyverse", "JavaScript"],
    "actions": [{"label": "How the data is made", "href": "/projects/cricket-stats-hub/", "icon": "arrowLeft"}],
    "glance": {"question": "", "did": []},  # a tool, not a write-up: RecordsPage shows no panel
    "examples": (
        ("Batters averaging 50+ in Tests, by strike rate in Australia", "format=tests-men&if=average.min.50&qualifyMin=20&country=Australia&rank=strikeRate&min=10"),
        ("Test all-rounders: 30+ with the bat, under 30 with the ball", "format=tests-men&if=average.min.30&if=bowlAverage.max.30&qualifyMin=30&rank=wickets&min=30"),
        ("Best averages in the fourth innings of a Test", "format=tests-men&innings=4&rank=average&min=20"),
        ("Best bowling in a Test innings", "format=tests-men&list=innings&rank=figures&min=0"),
        ("Highest Test scores by batters averaging under 20", "format=tests-men&if=average.max.20&qualifyMin=20&list=innings&rank=score&min=0"),
        ("Fastest-scoring Big Bash openers in run chases", "format=bbl&innings=2&position=1-2&rank=strikeRate&min=15"),
    ),
    "body": """
<section class="ask ask--examples" aria-labelledby="examples-title">
  <div class="cd-wrap examples" id="examples">
    <h2 id="examples-title">Try one of these, or ask your own</h2>
    <ul>
<!-- examples -->
    </ul>
  </div>
</section>
<div class="split">
<form class="ask" id="finder" data-reverse="false" aria-label="Your question">
  <fieldset>
    <legend>Show me</legend>
    <select name="format" aria-label="Format"></select>
    <div class="switch" role="radiogroup" aria-label="What to list">
      <label><input type="radio" name="list" value="players" checked> Players’ totals</label>
      <label><input type="radio" name="list" value="innings"> Single innings</label>
    </div>
  </fieldset>
  <fieldset>
    <legend>1. Players who</legend>
    <p class="hint">Judged on every match they played in this format.</p>
    <div id="conditions"></div>
    <label class="sample" id="qualify-min">from at least <input name="qualifyMin" type="number" inputmode="numeric" min="1" value="20"> innings</label>
    <button type="button" class="text-btn" id="add-condition"><span aria-hidden="true">+</span> <span>Add a condition</span></button>
    <div class="pair">
      <label>Bats
        <select name="hand"><option value="">Either hand</option><option value="Right">Right-handed</option><option value="Left">Left-handed</option></select>
      </label>
      <label>Bowls
        <select name="type"><option value="">Anything</option><option value="Pace">Pace</option><option value="Spin">Spin</option><option>Right-arm pace</option><option>Left-arm pace</option><option>Off spin</option><option>Leg spin</option><option>Left-arm orthodox</option><option>Left-arm wrist spin</option></select>
      </label>
    </div>
  </fieldset>
  <fieldset>
    <legend>2. In matches</legend>
    <div class="pair">
      <label>Played in <select name="country"></select></label>
      <label>Against <select name="against"></select></label>
      <label>From <select name="from"></select></label>
      <label>To <select name="to"></select></label>
    </div>
    <details id="more">
      <summary>More filters</summary>
      <div class="pair">
        <label>Ground <select name="ground"></select></label>
        <label>Playing for <select name="team"></select></label>
        <label>Home or away
          <select name="venue"><option value="">Either</option><option value="home">Home</option><option value="away">Away</option><option value="neutral">Neutral</option></select>
        </label>
        <label>Result <select name="result"></select></label>
        <label>Innings <select name="innings"></select></label>
        <label>Batting position
          <select name="position"><option value="">Any position</option><option value="1-2">Opening</option><option value="3">At three</option><option value="4">At four</option><option value="5">At five</option><option value="6">At six</option><option value="7">At seven</option><option value="8-12">At eight or lower</option></select>
        </label>
        <label>Tournament <select name="event"></select></label>
      </div>
    </details>
  </fieldset>
  <fieldset>
    <legend>3. Ranked by</legend>
    <select name="rank" aria-label="Ranked by"></select>
    <label class="sample">with at least <input name="min" type="number" inputmode="numeric" min="1" value="10"> <span id="min-unit">innings batted</span></label>
  </fieldset>
  <div class="ends">
    <button type="button" class="text-btn" id="clear">Clear filters</button>
    <a class="cd-btn cd-btn--primary to-answer" href="#results">See the answer</a>
  </div>
</form>
<section class="answer" id="results" aria-labelledby="answer-title">
  <h2 id="answer-title">The answer</h2>
  <p class="question" id="question" role="status"></p>
  <p class="coverage" id="coverage"></p>
  <div class="tools">
    <input id="find" type="search" placeholder="Find a player in the list" aria-label="Find a player in the list" autocomplete="off">
    <span id="count"></span>
    <button type="button" class="text-btn" id="share">Copy link</button>
  </div>
  <noscript><p class="status">This page needs JavaScript to work out the answers.</p></noscript>
  <p class="status" id="status" role="status" hidden></p>
  <div class="table-wrap" id="table" role="region" aria-label="Players" tabindex="0">
    <table><thead id="head"></thead><tbody id="rows"></tbody></table>
  </div>
  <p class="none" id="none" hidden></p>
  <button type="button" class="text-btn more" id="show-more" hidden>Show more</button>
  <div class="about">
    <h2>About the figures</h2>
    <p>Each one is added up from individual innings, so any mix of filters works. Tap a player to see the innings behind their totals, or a column heading to rank by it.</p>
    <p>Most of it is ball-by-ball data from <a href="https://cricsheet.org" target="_blank" rel="noopener noreferrer">Cricsheet</a>. Men’s Tests that Cricsheet doesn’t have come from ESPNcricinfo scorecards, through <a href="https://huggingface.co/datasets/bhuvaneshprasad/test-cricket-dataset-1877-2014" target="_blank" rel="noopener noreferrer">a public dataset</a>. In the 786 Tests found in both, 28,640 of 28,641 batting innings agree.</p>
    <p>Cricsheet <a href="https://cricsheet.org/article/explanation-for-withholding-of-afghanistani-matches/" target="_blank" rel="noopener noreferrer">withholds Afghanistan’s men’s matches</a> in protest at the treatment of its women’s team, so those are missing except for Tests up to 2023.</p>
    <p>Last updated <span id="updated"></span>.</p>
  </div>
</section>
</div>
<template id="condition">
  <div class="condition">
    <select aria-label="Figure"></select>
    <select aria-label="At least or at most"><option value="min">at least</option><option value="max">at most</option></select>
    <input type="number" inputmode="decimal" step="any" min="0" aria-label="Value">
    <button type="button" class="remove" aria-label="Remove this condition">✕</button>
  </div>
</template>
""",
}
