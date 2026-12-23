import { useId } from 'react';

/**
 * A cricket ball: a shaded navy sphere with a tilted seam, two rows of stitches on a darker
 * band. Decorative (`aria-hidden`). Colours come from the `--ball-*` tokens; `--ball` is
 * the site's accent (D40). `public/images/ball.svg` is the same drawing for places CSS or HTML needs a file: change both.
 */
export default function CricketBall({ className }: { className?: string }) {
  const id = useId();
  const leather = `${id}-leather`;
  const shadow = `${id}-shadow`;
  const clip = `${id}-clip`;
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={leather} cx="35%" cy="28%" r="80%">
          <stop offset="0" style={{ stopColor: 'var(--ball-shine)' }} />
          <stop offset="0.42" style={{ stopColor: 'var(--ball)' }} />
          <stop offset="1" style={{ stopColor: 'var(--ball-shade)' }} />
        </radialGradient>
        <radialGradient id={shadow} cx="38%" cy="32%" r="72%">
          <stop offset="0.55" style={{ stopColor: 'var(--ball-shade)', stopOpacity: 0 }} />
          <stop offset="1" style={{ stopColor: 'var(--ball-shade)', stopOpacity: 0.7 }} />
        </radialGradient>
        <clipPath id={clip}>
          <circle cx="12" cy="12" r="11.5" />
        </clipPath>
      </defs>
      <circle cx="12" cy="12" r="11.5" fill={`url(#${leather})`} />
      <g clipPath={`url(#${clip})`}>
        <g transform="rotate(28 12 12)" fill="none">
          <path d="M12.6 -1Q8.6 12 12.6 25" strokeWidth="6.4" strokeOpacity="0.32" style={{ stroke: 'var(--ball-shade)' }} />
          <g strokeWidth="2" strokeDasharray="1.2 0.85" style={{ stroke: 'var(--ball-seam)' }}>
            <path d="M11.2 -1Q7.2 12 11.2 25" />
            <path d="M14 -1Q10 12 14 25" />
          </g>
        </g>
      </g>
      {/* Shade over the stitches too, so the seam turns away with the ball. */}
      <circle cx="12" cy="12" r="11.5" fill={`url(#${shadow})`} />
    </svg>
  );
}
