import FeaturedEntry from '@/components/home/FeaturedEntry';
import ProjectLinkList from '@/components/home/ProjectLinkList';
import ProjectRow from '@/components/home/ProjectRow';
import ProjectShot from '@/components/home/ProjectShot';
import SeasonLeaderboard from '@/components/home/SeasonLeaderboard';
import Section from '@/components/ui/Section';
import { SECTIONS } from '@/content/sections';
import { projectsWithoutShots, projectsWithShots } from '@/content/selectors';
import type { FeaturedProject, Project, ProjectList } from '@/content/types';

type Props = { featured: FeaturedProject; projects: Project[]; earlier: ProjectList };

/** Projects section: entries with evidence beside them, one ruled row per other project, then earlier work. */
export default function Projects({ featured, projects, earlier }: Props) {
  const { leaderboard } = featured;
  return (
    <Section section={SECTIONS.projects}>
      {/* The Brownlow model is one consolidated entry covering every season — keep it that way. */}
      <FeaturedEntry project={featured}>
        <SeasonLeaderboard {...leaderboard} />
      </FeaturedEntry>
      {projectsWithShots(projects).map((p) => (
        <FeaturedEntry key={p.slug} project={p}>
          <ProjectShot shot={p.shot} />
        </FeaturedEntry>
      ))}
      <ul className="ledger">
        {projectsWithoutShots(projects).map((p) => (
          <ProjectRow key={p.slug} project={p} />
        ))}
      </ul>
      <ProjectLinkList list={earlier} />
    </Section>
  );
}
