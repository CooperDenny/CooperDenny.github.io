#!/usr/bin/env python3
"""Copy the 2026 predictions board from a clone of AFLBrownlowPredictor into the site (D50).

    python3 scripts/copy-brownlow-board.py ../aflbrownlowpredictor

The board is published as it is, with three changes: player photos are dropped, because they load from afl.com.au
(it shows initials instead), it links back to the write-up, and it names that write-up as the page to index.
"""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SLUG = "afl-brownlow-2026"


def swap(src: str, old: str, new: str) -> str:
    if src.count(old) != 1:
        raise SystemExit(f"Expected exactly one {old!r} in the board: has it changed?")
    return src.replace(old, new)


def main() -> None:
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    board = (Path(sys.argv[1]) / "2026" / "AFL.Brownlow.Predicted.Votes.2026.html").read_text(encoding="utf-8")
    board = re.sub(r'"Photo":"[^"]*",?', "", board)
    board = swap(board, "</title>", f'</title>\n<link rel="canonical" href="https://cooperdenny.github.io/projects/{SLUG}/">')
    board = swap(
        board,
        '<span class="eyebrow">AFL &middot; 2026 Season</span>',
        f'<a class="eyebrow" href="/projects/{SLUG}/" style="display:inline-block;padding:14px 0">&larr; Back to the write-up</a>',
    )
    out = ROOT / "public" / "projects" / SLUG / "board" / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(board, encoding="utf-8")
    print(f"✓ {out.relative_to(ROOT)} ({len(board) / 1e6:.1f} MB)")


if __name__ == "__main__":
    main()
