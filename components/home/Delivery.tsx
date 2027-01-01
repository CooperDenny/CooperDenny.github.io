'use client';

import { useState } from 'react';
import CricketBall from '@/components/ui/CricketBall';

/**
 * The underline that draws as the ball rolls to rest beside the name. Tapping the ball bowls it again:
 * a new `key` remounts the elements, which restarts their CSS animations.
 * Pure decoration, so it is hidden from screen readers and skipped by the Tab key.
 */
export default function Delivery() {
  const [bowled, setBowled] = useState(0);
  return (
    <span key={bowled} className={`delivery${bowled ? ' delivery--again' : ''}`} aria-hidden="true">
      <span className="delivery__trail" />
      <button type="button" tabIndex={-1} className="delivery__ball" onClick={() => setBowled((n) => n + 1)}>
        <CricketBall />
      </button>
    </span>
  );
}
