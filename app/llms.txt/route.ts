import { siteConfig } from '@/config/site';
import { education, experience, featuredProject, profile, projects, skills } from '@/content/profile';
import { llmsText } from '@/lib/llms';

export const dynamic = 'force-static';

/** /llms.txt: the CV as plain Markdown, for AI assistants asked about Cooper (D46). Written once, at build time. */
export function GET() {
  const text = llmsText({ profile, experience, projects: [featuredProject, ...projects], skills, education }, siteConfig.url);
  return new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
