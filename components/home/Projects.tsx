import ProjectEntry from '@/components/home/ProjectEntry';
import Section from '@/components/ui/Section';
import { SECTIONS } from '@/content/sections';
import type { Project } from '@/content/types';

/** Projects section: one grid, every project at the same size (D42). */
export default function Projects({ projects }: { projects: Project[] }) {
  return (
    <Section section={SECTIONS.projects}>
      <ul className="projects">
        {projects.map((p) => (
          <ProjectEntry key={p.slug} project={p} />
        ))}
      </ul>
    </Section>
  );
}
