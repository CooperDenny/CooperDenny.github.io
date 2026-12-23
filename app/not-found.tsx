import type { Metadata } from 'next';
import SiteLayout from '@/app/(site)/layout';
import ActionLink from '@/components/ui/ActionLink';
import { CV_HREF, NOT_FOUND, SECTIONS } from '@/content/sections';

export const metadata: Metadata = { title: NOT_FOUND.title, alternates: { canonical: null } };

/** Exported as 404.html, which GitHub Pages serves for any missing URL. Outside (site), so it adds the chrome itself. */
export default function NotFound() {
  return (
    <SiteLayout>
      <div className="container not-found">
        <h1>{NOT_FOUND.title}</h1>
        <p>{NOT_FOUND.body}</p>
        <div className="actions">
          <ActionLink href="/" variant="primary">
            {NOT_FOUND.home}
          </ActionLink>
          <ActionLink href={`/#${SECTIONS.projects.id}`} variant="ghost">
            {SECTIONS.projects.label}
          </ActionLink>
          <ActionLink href={CV_HREF} variant="ghost">
            CV
          </ActionLink>
        </div>
      </div>
    </SiteLayout>
  );
}
