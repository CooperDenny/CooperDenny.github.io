"""The "All four seasons" section on each Brownlow write-up: a scorecard and a player lookup (D48).

It is computed from the season tables in the published reports, so it can't disagree with them. Two rows come from
content/brownlow-analysis.json, a copy of analysis/results.json in the AFLBrownlowPredictor repository (D50).
"""

from __future__ import annotations

import html
import json
from dataclasses import dataclass
from pathlib import Path
from typing import Optional

from .extensions import ReportExtension, read_datatables
from .model import PageCopy
from .transforms import DescribePlot, Transform

HIT_RATE_LABEL = "Games where it found the 3-vote player"


def _place(n: int) -> str:
    """1 -> '1st', 22 -> '22nd'."""
    suffix = "th" if n % 100 in (11, 12, 13) else {1: "st", 2: "nd", 3: "rd"}.get(n % 10, "th")
    return f"{n}{suffix}"


@dataclass(frozen=True)
class Season:
    """One season's leaderboard: every player who polled, or was predicted to."""

    year: str
    hit_rate: str  # from the page's own metrics: the report's count leaves out games with no votes recorded
    players: tuple[tuple[str, int, int], ...]  # (name, predicted, actual)

    @classmethod
    def from_report(cls, year: str, src: str, hit_rate: str) -> "Season":
        """Read the season table (the one with both vote totals) from a knitted report."""
        table = next((t for t in read_datatables(src) if t.has("Player", "Predicted.Votes", "Actual.Votes")), None)
        if table is None:
            raise ValueError(f"Brownlow {year}: no season table with predicted and actual votes")
        columns = (table.column(c) for c in ("Player", "Predicted.Votes", "Actual.Votes"))
        return cls(year, hit_rate, tuple(zip(*columns)))

    @property
    def correlation(self) -> float:
        """Pearson's r between predicted and actual tallies."""
        n = len(self.players)
        mean_p, mean_a = sum(p for _, p, _ in self.players) / n, sum(a for *_, a in self.players) / n
        cov = sum((p - mean_p) * (a - mean_a) for _, p, a in self.players)
        var_p = sum((p - mean_p) ** 2 for _, p, _ in self.players)
        var_a = sum((a - mean_a) ** 2 for *_, a in self.players)
        return cov / (var_p * var_a) ** 0.5

    @property
    def error(self) -> float:
        """Mean absolute error, in votes per player."""
        return sum(abs(p - a) for _, p, a in self.players) / len(self.players)

    def top_pick(self) -> tuple[str, int]:
        """The model's top player, and where they finished."""
        name, _, actual = max(self.players, key=lambda row: row[1])
        return name, 1 + sum(a > actual for *_, a in self.players)

    def winner(self) -> tuple[str, int]:
        """The player with the most votes, and where the model had them."""
        name, predicted, _ = max(self.players, key=lambda row: row[2])
        return name, 1 + sum(p > predicted for _, p, _ in self.players)


class BrownlowSeasons(ReportExtension):
    """Adds the section to a page's header block, under "On this page"."""

    EXAMPLE = "Nick Daicos"  # shown before anyone searches, so the lookup says something without JavaScript

    def __init__(self, projects_dir: Path, copies: dict[str, dict], analysis: dict):
        self.projects_dir, self.copies, self.analysis = projects_dir, copies, analysis
        self._html: Optional[str] = None

    def enrich(self, copy: PageCopy, src: str) -> PageCopy:
        self._html = self._html or self._section(self._seasons())
        return copy.with_extra(self._html)

    def transforms(self) -> list[Transform]:
        return [DescribePlot("Scatter plot of each player’s predicted votes against their actual votes, with a fitted line rising to the right")]

    def _seasons(self) -> list[Season]:
        seasons = []
        for slug, copy in sorted(self.copies.items()):
            hit_rate = next(value for value, label in copy["glance"]["metrics"] if label.startswith(HIT_RATE_LABEL))
            report = (self.projects_dir / slug / "index.html").read_text(encoding="utf-8")
            seasons.append(Season.from_report(slug.rsplit("-", 1)[1], report, hit_rate))
        return seasons

    def _section(self, seasons: list[Season]) -> str:
        names = sorted({name for s in seasons for name, *_ in s.players})
        data = {s.year: {name: [p, a] for name, p, a in s.players} for s in seasons}
        options = "".join(f'<option value="{html.escape(n, quote=True)}"></option>' for n in names)
        payload = json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
        return f"""<section class="cd-extra" id="seasons" aria-labelledby="cd-seasons-title">
  <h2 id="cd-seasons-title">All four seasons</h2>
  <p>{self._against_coaches()}</p>
  {self._scorecard(seasons)}
  <p class="cd-extra__note">The medal chance comes from replaying each season 20,000 times with the model’s predictions. It ignores suspensions.</p>
  <h3>Look up a player</h3>
  <p>Votes the model predicted and votes the umpires gave, for the {len(names)} players who polled or were predicted to.</p>
  <form class="cd-form" id="cd-lookup">
    <label>Player <input type="text" name="player" list="cd-players" value="{self.EXAMPLE}" autocomplete="off" spellcheck="false"></label>
    <datalist id="cd-players">{options}</datalist>
  </form>
  <div id="cd-lookup-result" aria-live="polite">{self._player(self.EXAMPLE, data)}</div>
  <p class="cd-extra__note">A dash means no votes predicted or polled that season.</p>
  <script type="application/json" id="cd-lookup-data">{payload}</script>
</section>"""

    def _against_coaches(self) -> str:
        overall, seasons = self.analysis["overall"], self.analysis["baseline"]
        ahead = sum(s["model"]["hits"] > s["coaches"]["hits"] for s in seasons.values())
        return (
            f"Is it better than copying the coaches? Across {overall['games']:,} games from {min(seasons)} to {max(seasons)}, the model found "
            f"the 3-vote player in <strong>{overall['model']:.0%}</strong>. Giving the 3 votes to the player with the most "
            f"coaches’ votes found {overall['coaches']:.0%}. The model was ahead in {'every season' if ahead == len(seasons) else f'{ahead} of {len(seasons)} seasons'}."
        )

    def _coaches_rate(self, season: Season) -> str:
        coaches = self.analysis["baseline"][season.year]["coaches"]
        return f"{coaches['hits'] / coaches['games']:.0%}"

    def _winner_chance(self, season: Season) -> str:
        winner, _ = season.winner()
        return next(f"{c['chance']:.0%}" for c in self.analysis["chances"] if (str(c["season"]), c["player"]) == (season.year, winner))

    def _scorecard(self, seasons: list[Season]) -> str:
        def who(pair: tuple[str, int], verb: str) -> str:
            return f"{html.escape(pair[0])}<small>{verb} {_place(pair[1])}</small>"

        rows = [
            ("Correlation with the real count", [f"{s.correlation:.3f}" for s in seasons]),
            ("Average error, votes per player", [f"{s.error:.1f}" for s in seasons]),
            ("Found the 3-vote player", [s.hit_rate for s in seasons]),
            ("Coaches’ votes alone found", [self._coaches_rate(s) for s in seasons]),
            ("Its top pick", [who(s.top_pick(), "finished") for s in seasons]),
            ("The winner", [who(s.winner(), "predicted") for s in seasons]),
            ("Medal chance it gave the winner", [self._winner_chance(s) for s in seasons]),
        ]
        head = "".join(f'<th scope="col" role="columnheader">{s.year}</th>' for s in seasons)
        body = "".join(
            f'<tr role="row"><th scope="row" role="rowheader">{label}</th>{"".join(f"""<td role="cell">{c}</td>""" for c in cells)}</tr>' for label, cells in rows
        )
        return f'<table class="cd-grid cd-grid--seasons" role="table"><thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Unseen season</th>{head}</tr></thead><tbody role="rowgroup">{body}</tbody></table>'

    @staticmethod
    def _player(name: str, data: dict[str, dict[str, list[int]]]) -> str:
        """One player's seasons. widgets.js draws the same table when someone searches."""
        found = [data[year].get(name) for year in data]
        cells = lambda i: "".join(f"<td role=\"cell\">{row[i] if row else '–'}</td>" for row in found)  # noqa: E731
        head = "".join(f'<th scope="col" role="columnheader">{year}</th>' for year in data)
        return (
            f'<table class="cd-grid cd-grid--seasons" role="table"><thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">{html.escape(name)}</th>{head}</tr></thead><tbody role="rowgroup">'
            f'<tr role="row"><th scope="row" role="rowheader">Predicted</th>{cells(0)}</tr><tr role="row"><th scope="row" role="rowheader">Actual</th>{cells(1)}</tr></tbody></table>'
        )
