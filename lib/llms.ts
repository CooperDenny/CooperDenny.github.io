import { CV_HREF } from '@/content/sections';
import { contactChannels, roleAt } from '@/content/selectors';
import type { Education, Job, Profile, Project, SkillGroup } from '@/content/types';
import { commaList, dateRange } from '@/lib/format';

type Site = { profile: Profile; experience: Job[]; projects: Project[]; skills: SkillGroup[]; education: Education };

const bullets = (items: string[]) => items.map((item) => `- ${item}`).join('\n');

/** The site's content as Markdown, in the llms.txt shape (llmstxt.org): title, summary, then sections of facts and links. */
export function llmsText({ profile, experience, projects, skills, education }: Site, siteUrl: string): string {
  const link = (label: string, href: string) => `[${label}](${new URL(href, siteUrl).href})`;
  const sections = [
    `# ${profile.name}`,
    `> ${roleAt(profile)}, ${profile.location}. ${profile.resumeSummary}`,
    bullets([link('Portfolio', '/'), link('CV', CV_HREF), ...contactChannels(profile.contact).map((c) => link(c.label, c.href))]),
    '## Experience',
    ...experience.flatMap((job) => [
      `### ${job.company}`,
      job.roles.map((r) => `${r.title} (${dateRange(r.start, r.end)})`).join('; '),
      job.summary,
      bullets(job.highlights.map((h) => h.replaceAll('**', ''))),
      `Tools: ${commaList(job.stack)}`,
    ]),
    '## Projects',
    ...projects.flatMap((p) => [
      `### ${p.title}`,
      p.summary,
      `Tools: ${commaList(p.stack)}`,
      bullets(p.links.map((l) => link(l.label, l.href))),
    ]),
    '## Skills',
    bullets(skills.map((g) => `${g.label}: ${commaList(g.items)}`)),
    '## Education',
    `${education.degree}, ${education.institution} (${dateRange(education.start, education.end)}). ${education.result}. ${education.detail}`,
  ];
  return `${sections.join('\n\n')}\n`;
}
