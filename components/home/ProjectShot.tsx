import type { Screenshot } from '@/content/types';

/** A captioned screenshot of a real product, in the evidence column. */
export default function ProjectShot({ shot }: { shot: Screenshot }) {
  return (
    <figure className="shot">
      {/* Plain <img>: static export, no next/image optimisation (D01, D04). */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} loading="lazy" decoding="async" />
      <figcaption>{shot.caption}</figcaption>
    </figure>
  );
}
