import Icon from '@/components/ui/Icon';
import SmartLink from '@/components/ui/SmartLink';
import Tools from '@/components/ui/Tools';
import type { Project } from '@/content/types';
import { isExternal } from '@/lib/links';

/** One project: picture, title, one sentence, tools and links. Every project gets this same entry (D42, D44). */
export default function ProjectEntry({ project }: { project: Project }) {
  return (
    <li className="project">
      {/* Plain <img>: static export, no next/image optimisation (D01, D04). */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="project__image"
        src={project.image.src}
        alt={project.image.alt}
        width={960}
        height={540}
        loading="lazy"
        decoding="async"
      />
      <h3>{project.title}</h3>
      <p className="project__summary">{project.oneLiner}</p>
      <Tools items={project.stack} />
      <ul className="project__links">
        {project.links.map((l) => (
          <li key={l.href}>
            <SmartLink href={l.href} className="text-link">
              <span className="drawn">{l.label}</span> <Icon name={isExternal(l.href) ? 'external' : 'arrowRight'} />
            </SmartLink>
          </li>
        ))}
      </ul>
    </li>
  );
}
