import type { CSSProperties } from 'react';
import { rowMarks, type RowMarks } from '@/content/selectors';
import type { ModelSeason, PlayerResult } from '@/content/types';
import { ordinal } from '@/lib/format';

type Props = { title: string; seasons: ModelSeason[]; initial: number };

/**
 * The Brownlow model's leaderboard beside the votes each player polled, one season at a time.
 * The season switch is native radio buttons and CSS, so it needs no JavaScript and works with arrow keys.
 * On a switch the dots slide from the last season's positions to the new ones (D38).
 */
export default function SeasonLeaderboard({ title, seasons, initial }: Props) {
  const marks = seasons[0].results.map((_, row) => rowMarks(seasons, row));
  const id = (year: number) => `brownlow-${year}`;
  return (
    <fieldset className="seasons">
      <legend className="seasons__title">{title}</legend>
      {seasons.map((s) => (
        <input
          key={s.year}
          className="seasons__radio"
          type="radio"
          name="brownlow-season"
          id={id(s.year)}
          defaultChecked={s.year === initial}
          autoComplete="off"
        />
      ))}
      <div className="seasons__tabs">
        {seasons.map((s) => (
          <label key={s.year} htmlFor={id(s.year)}>
            {s.year}
          </label>
        ))}
      </div>
      <div className="seasons__panels">
        {seasons.map((s) => (
          <Season key={s.year} season={s} marks={marks} />
        ))}
      </div>
    </fieldset>
  );
}

function Season({ season, marks }: { season: ModelSeason; marks: RowMarks[][] }) {
  return (
    <div className="season">
      <table className="board">
        <caption>
          {season.note} <strong>{season.hitRate}</strong>
        </caption>
        <thead>
          <tr>
            <th scope="col">Player</th>
            <th scope="col">
              <span className="dot dot--model" aria-hidden="true" /> Model
            </th>
            <th scope="col">
              <span className="dot dot--actual" aria-hidden="true" /> Actual
            </th>
            <th scope="col">Rank</th>
          </tr>
        </thead>
        <tbody>
          {season.results.map((r, row) => (
            <PlayerRow key={r.player} result={r} marks={marks[row]} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PlayerRow({ result: r, marks }: { result: PlayerResult; marks: RowMarks[] }) {
  return (
    <tr>
      <th scope="row">
        <span className="board__name">{r.player}</span>
        <Gap marks={marks} />
      </th>
      <td className="figure">{r.predicted}</td>
      <td className="figure board__actual">{r.actual}</td>
      <td className="figure">{ordinal(r.rank)}</td>
    </tr>
  );
}

/**
 * The two tallies on one line from zero: the shorter the join, the closer the call. The figures beside it say the same.
 * Takes the row's marks for every season (`--model-1`, `--model-2`…); globals.css picks the chosen season's.
 */
function Gap({ marks }: { marks: RowMarks[] }) {
  const at = (share: number) => `${(share * 100).toFixed(1)}%`;
  const style = Object.fromEntries(
    marks.flatMap((m, i) => [
      [`--model-${i + 1}`, at(m.model)],
      [`--actual-${i + 1}`, at(m.actual)],
      [`--from-${i + 1}`, at(m.from)],
      [`--length-${i + 1}`, m.length.toFixed(3)],
    ]),
  ) as CSSProperties;
  return (
    <span className="gap" style={style} aria-hidden="true">
      <span className="gap__join" />
      <span className="gap__mark gap__mark--actual">
        <span className="dot dot--actual" />
      </span>
      <span className="gap__mark gap__mark--model">
        <span className="dot dot--model" />
      </span>
    </span>
  );
}
