#!/usr/bin/env python3
"""Build the 2026 predictions board from a clone of AFLBrownlowPredictor (D50, D51).

    python3 scripts/copy-brownlow-board.py ../AFLBrownlowPredictor

The votes, stats and behaviour come from the board in that repository. This gives it the site's navigation and header,
swaps its styles for public/projects/board.css, and serves the player photos from this site as small WebP copies.
Photos it already has are kept, so only new players are downloaded. That step needs Pillow (`pip install pillow`).
"""

from __future__ import annotations

import html
import io
import json
import re
import sys
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import date
from pathlib import Path

from project_pages.catalog import Catalog
from project_pages.icons import IconSet
from project_pages.render import Renderer
from project_pages.settings import CONTENT_DIR, PROJECTS_DIR, Settings

SLUG = "afl-brownlow-2026"
OUT = PROJECTS_DIR / SLUG / "board"
PHOTO_SIZE = 112  # twice the largest display size, 56px
TITLE = "2026 Brownlow predictions"
LEDE = "My model’s pick for the 3, 2 and 1 votes in every game of 2026, next to the votes the umpires gave."
# In the past-results tables but not in the 2026 data: their photos, from the 2025 season's.
ABSENT = {"Jack Viney": "291902", "Tom Green": "1009528"}
ABSENT_URL = "https://s.afl.com.au/staticfile/AFL Tenant/AFL/Players/ChampIDImages/AFL/2025014/{}.png?im=Scale,width=0.6,height=0.6"
PHOTO = re.compile(r'"Photo":"([^"]*/([\w-]+)\.png[^"]*)"')


def swap(src: str, old: str, new: str, count: int = 1) -> str:
    if src.count(old) != count:
        raise SystemExit(f"Expected {old!r} {count} time(s) in the board, found {src.count(old)}: has it changed?")
    return src.replace(old, new)


def between(src: str, start: str, end: str, new: str) -> str:
    """Replace everything from `start` to the first `end` after it, both included."""
    if src.count(start) != 1:
        raise SystemExit(f"Expected exactly one {start!r} in the board: has it changed?")
    a = src.index(start)
    return src[:a] + new + src[src.index(end, a) + len(end) :]


def short_date(iso: str) -> str:
    """2026-03-08 becomes 8 Mar, held together by a non-breaking space."""
    day = date.fromisoformat(iso)
    return f"{day.day}\u00a0{day:%b}"


def save_photo(player_id: str, url: str) -> None:
    path = OUT / "players" / f"{player_id}.webp"
    if path.exists():
        return
    from PIL import Image

    with urllib.request.urlopen(urllib.parse.quote(url, safe=":/?=,&%"), timeout=60) as res:
        photo = Image.open(io.BytesIO(res.read())).convert("RGBA")
    photo.thumbnail((PHOTO_SIZE, PHOTO_SIZE), Image.LANCZOS)
    photo.save(path, "WEBP", quality=80, method=6)


def head(r: Renderer) -> str:
    s = r.settings
    title = html.escape(f"{TITLE} — {s.identity.name}")
    return f"""<title>{title}</title>
<meta name="description" content="{html.escape(LEDE, quote=True)}">
<meta name="theme-color" content="{s.theme_color}">
<meta name="color-scheme" content="light">
<link rel="canonical" href="{s.url}/projects/{SLUG}/">
<link rel="icon" href="/favicon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{html.escape(LEDE, quote=True)}">
<meta property="og:image" content="{s.url}{s.share_card(SLUG)}">
<meta name="twitter:card" content="summary_large_image">
{r.fonts()}
{r.stylesheets("/tokens.css", "../../site.css", "../../board.css")}
{r.analytics()}"""


def header(r: Renderer) -> str:
    return f"""{r.nav()}
<header class="cd-hero">
  <div class="cd-wrap">
    <h1>{TITLE}</h1>
    <p class="cd-hero__lede">{LEDE}</p>
    <dl class="tiles">
      <div><dt>Model’s pick</dt><dd id="tile-leader"></dd><dd id="tile-leader-sub"></dd></div>
      <div><dt>Games</dt><dd id="tile-games"></dd><dd><span id="tile-rounds"></span> rounds</dd></div>
      <div><dt>Players</dt><dd id="tile-players"></dd><dd>predicted to poll</dd></div>
    </dl>
    <div class="cd-hero__actions"><a class="cd-btn cd-btn--ghost" href="/projects/{SLUG}/">{r.icon("arrowLeft")} How the model works</a></div>
  </div>
</header>
<div class="tabs"><div class="tabbar" role="group" aria-label="Views">
  <button class="tab-btn active" data-view="leaderboard" aria-pressed="true">Leaderboard</button>
  <button class="tab-btn" data-view="teams" aria-pressed="false">Teams</button>
  <button class="tab-btn" data-view="matches" aria-pressed="false">Matches</button>
  <button class="tab-btn" data-view="history" aria-pressed="false">Past results</button>
</div></div>"""


def restyle(board: str, r: Renderer) -> str:
    board = PHOTO.sub(lambda m: f'"Photo":"players/{m.group(2)}.webp"', board)
    board = re.sub(r'"([Dd]ate)":"([\d-]{10})"', lambda m: f'"{m.group(1)}":"{short_date(m.group(2))}"', board)
    board = between(board, "<title>", "</title>", "")
    board = between(board, "<style>", "</style>", head(r))
    board = swap(board, "<body>", '<body class="cd-page board">')
    board = between(board, '<header class="board">', "</header>", header(r))
    board = swap(board, "<main>", '<main id="cd-main">')
    board = swap(board, '<div class="modal-panel" role="dialog"', '<div class="modal-panel" tabindex="-1" role="dialog"')

    # Headings and intros: one sentence each, in the site's voice.
    board = between(board, '<p class="section-intro">Every player predicted', "</p>", '<p class="section-intro">Tap a player for every game they played. Scroll the table sideways for each round.</p>')
    board = between(board, '<p class="section-intro">Each club', "</p>", '<p class="section-intro">Predicted votes added up by club.</p>')
    board = between(board, '<p class="section-intro">Every game this season', "</p>", '<p class="section-intro">The players predicted to poll in each game. xVotes is what the model expected before ranking players 3, 2, 1. AFLCA is the coaches’ votes.</p>')
    board = between(board, '<div class="history-intro">', "</div>", '<p class="section-intro">The model’s top ten each season beside the real one.</p>')
    board = swap(board, ">Votes <span", ">Predicted <span")
    board = swap(board, "<th>&nbsp;</th>", '<th class="bar-head"><span class="sr-only">Share of the most</span></th>')
    board = swap(board, 'leader.Predicted_Votes + " predicted votes"', 'leader.Predicted_Votes + " predicted, " + leader.Actual_Votes + " actual"')
    board = swap(board, '[["MAE", ', '[["Average error, votes per player", ', 4)
    board = swap(board, '["3-vote accuracy", ', '["3-vote player found", ', 4)

    # Player photos beside every name, in the team and past-results tables too. The name is next to it, so alt is empty.
    initials = "class=\"avatar ' + cls + '\" style=\"display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:var(--text-faint)\""
    board = swap(board, initials, "class=\"avatar ' + cls + '\" aria-hidden=\"true\"")
    board = between(board, "'onerror=", "}))\" />';", "'onerror=\"this.replaceWith(Object.assign(document.createElement(\\'span\\'),{className:\\'avatar ' + cls + '\\',textContent:\\'' + initials(name) + '\\'}))\" />';")
    board = swap(board, 'alt="\' + alt + \'" loading="lazy" ', 'alt="" width="40" height="40" loading="lazy" ')
    board = swap(board, '    var alt = name.replace(/"/g, "&quot;");\n', "")
    board = swap(
        board,
        "  /* ---------------- Leaderboard (fully pivoted) ---------------- */",
        "  var PHOTOS = " + json.dumps({name: f"players/{pid}.webp" for name, pid in ABSENT.items()}) + """;
  MATCHES.forEach(function (m) {
    (m.home_roster || []).concat(m.away_roster || []).forEach(function (p) { PHOTOS[p.Player] = p.Photo; });
  });
  LEADERBOARD.forEach(function (p) { PHOTOS[p.Player] = p.Photo; });

  /* ---------------- Leaderboard (fully pivoted) ---------------- */""",
    )
    board = swap(
        board,
        "(t.top ? t.top.Player + ' <span class=\"player-team\">(' + t.top.Predicted_Votes + ')</span>' : '&ndash;')",
        "(t.top ? '<div class=\"player-cell\">' + avatarImg(t.top.Photo, t.top.Player, 'sm') + '<span>' + t.top.Player + ' (' + t.top.Predicted_Votes + ')</span></div>' : '&ndash;')",
    )
    board = swap(
        board,
        "<td><span class=\"history-player\">' + r[0] + '</span><span class=\"history-team\">' + r[1] + '</span></td>",
        "<td><div class=\"player-cell\">' + avatarImg(PHOTOS[r[0]], r[0], 'sm') + '<span><span class=\"history-player\">' + r[0] + '</span><span class=\"history-team\">' + r[1] + '</span></span></div></td>",
    )

    # Keyboard access: names are buttons, sortable headings take Enter, and the pop-up takes and returns focus.
    for name in ("p.Player", "v.Player"):
        n = board.count(f"<span class=\"player-name\">' + {name} + '</span>")
        board = swap(board, f"<span class=\"player-name\">' + {name} + '</span>", f"<button type=\"button\" class=\"player-name\">' + {name} + '</button>", n)
    board = swap(board, 'function openModal() { modalOverlay.classList.add("open"); }', 'var opener;\n  function openModal() { opener = document.activeElement; modalOverlay.classList.add("open"); document.body.style.overflow = "hidden"; document.getElementById("modal-close").focus(); }')
    board = swap(board, 'function closeModal() { modalOverlay.classList.remove("open"); }', 'function closeModal() { if (!modalOverlay.classList.contains("open")) return; modalOverlay.classList.remove("open"); document.body.style.overflow = ""; if (opener) opener.focus(); }')
    board = swap(board, 'if (e.key === "Escape") closeModal(); });', 'if (e.key === "Escape") closeModal();\n    if (e.key === "Tab" && modalOverlay.classList.contains("open")) { e.preventDefault(); var stops = [document.getElementById("modal-close"), modalBody.querySelector(".table-wrap")]; stops[document.activeElement === stops[0] ? 1 : 0].focus(); } });')
    board = swap(board, '<div class="table-wrap stat-table-wrap">', '<div class="table-wrap stat-table-wrap" tabindex="0">')
    board = swap(board, 'document.querySelectorAll("th.sortable").forEach(function (th) {\n', 'document.querySelectorAll("th.sortable").forEach(function (th) {\n    th.tabIndex = 0;\n    th.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); th.click(); } });\n')
    board = swap(board, '      var arrow = th.querySelector(".sort-arrow");\n      arrow.style.opacity = 1;\n      arrow.textContent = lbSortDir === -1 ? "▾" : "▴";\n', '      document.querySelectorAll("th.sortable").forEach(function (h) { h.removeAttribute("aria-sort"); });\n      th.setAttribute("aria-sort", lbSortDir === -1 ? "descending" : "ascending");\n')
    board = swap(board, 'document.querySelectorAll("th.sortable .sort-arrow").forEach(function (s) { s.textContent = "▾"; s.style.opacity = 0.35; });', "")
    board = re.sub(r' <span class="sort-arrow"[^>]*>[^<]*</span>', "", board)
    board = swap(board, 'class="num sortable" data-sort="Predicted_Votes"', 'class="num sortable" aria-sort="descending" data-sort="Predicted_Votes"')
    board = swap(board, 'forEach(function (b) { b.classList.remove("active"); });', 'forEach(function (b) { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });')
    board = swap(board, '      btn.classList.add("active");\n', '      btn.classList.add("active");\n      btn.setAttribute("aria-pressed", "true");\n')
    return board


def main() -> None:
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    board = (Path(sys.argv[1]) / "2026" / "AFL.Brownlow.Predicted.Votes.2026.html").read_text(encoding="utf-8")
    photos = {m.group(2): m.group(1) for m in PHOTO.finditer(board)}
    photos |= {pid: ABSENT_URL.format(pid) for pid in ABSENT.values()}
    (OUT / "players").mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(8) as pool:
        list(pool.map(lambda p: save_photo(*p), photos.items()))

    renderer = Renderer(Settings.load(), Catalog.load(CONTENT_DIR / "projects.json"), IconSet.load(CONTENT_DIR / "icons.json"))
    page = restyle(board, renderer)
    (OUT / "index.html").write_text(page, encoding="utf-8")
    print(f"✓ board/index.html ({len(page) / 1e6:.1f} MB) and {len(photos)} player photos")


if __name__ == "__main__":
    main()
