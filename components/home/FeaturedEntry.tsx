import type { ReactNode } from 'react';
import Icon from '@/components/ui/Icon';
import SmartLink from '@/components/ui/SmartLink';
import Tools from '@/components/ui/Tools';
import type { Project } from '@/content/types';
import { isExternal } from '@/lib/links';

/** A project with its evidence: the claim, tools and links on the left, the proof (`children`) on the right (D36). */
export default function FeaturedEntry({ project, children }: { project: Project; children: ReactNode }) {
  return (
    <article className="featured">
      <div className="featured__copy">
        <h3>{project.title}</h3>
        <p className="featured__summary">{project.oneLiner}</p>
        <Tools items={project.stack} />
        <ul className="featured__links">
          {project.links.map((l) => (
            <li key={l.href}>
              <SmartLink href={l.href} className="text-link">
                <span className="drawn">{l.label}</span> <Icon name={isExternal(l.href) ? 'external' : 'arrowRight'} />
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
      <div className="featured__evidence">{children}</div>
    </article>
  );
}
