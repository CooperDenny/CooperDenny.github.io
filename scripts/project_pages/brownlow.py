"""The "All three seasons" section on each Brownlow write-up: a scorecard and a player lookup (D48).

Everything is computed from the season tables in the published reports, so it can't disagree with them.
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

    def __init__(self, projects_dir: Path, copies: dict[str, dict]):
        self.projects_dir, self.copies = projects_dir, copies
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
  <h2 id="cd-seasons-title">All three seasons</h2>
  {self._scorecard(seasons)}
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

    @staticmethod
    def _scorecard(seasons: list[Season]) -> str:
        def who(pair: tuple[str, int], verb: str) -> str:
            return f"{html.escape(pair[0])}<small>{verb} {_place(pair[1])}</small>"

        rows = [
            ("Correlation with the real count", [f"{s.correlation:.3f}" for s in seasons]),
            ("Average error, votes per player", [f"{s.error:.1f}" for s in seasons]),
            ("Found the 3-vote player", [s.hit_rate for s in seasons]),
            ("Its top pick", [who(s.top_pick(), "finished") for s in seasons]),
            ("The winner", [who(s.winner(), "predicted") for s in seasons]),
        ]
        head = "".join(f'<th scope="col">{s.year}</th>' for s in seasons)
        body = "".join(
            f'<tr><th scope="row">{label}</th>{"".join(f"<td>{c}</td>" for c in cells)}</tr>' for label, cells in rows
        )
        return f'<table class="cd-grid"><thead><tr><th scope="col">Unseen season</th>{head}</tr></thead><tbody>{body}</tbody></table>'

    @staticmethod
    def _player(name: str, data: dict[str, dict[str, list[int]]]) -> str:
        """One player's seasons. widgets.js draws the same table when someone searches."""
        found = [data[year].get(name) for year in data]
        cells = lambda i: "".join(f"<td>{row[i] if row else '–'}</td>" for row in found)  # noqa: E731
        head = "".join(f'<th scope="col">{year}</th>' for year in data)
        return (
            f'<table class="cd-grid"><thead><tr><th scope="col">{html.escape(name)}</th>{head}</tr></thead><tbody>'
            f'<tr><th scope="row">Predicted</th>{cells(0)}</tr><tr><th scope="row">Actual</th>{cells(1)}</tr></tbody></table>'
        )
