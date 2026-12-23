import {
  ResumeEducation,
  ResumeExperience,
  ResumeHeader,
  ResumeProjects,
  ResumeSkills,
  ResumeSummary,
  ResumeToolbar,
} from '@/components/resume/ResumeSections';
import { siteConfig } from '@/config/site';
import { education, experience, featuredProject, profile, projects, skills } from '@/content/profile';
import { CV_HREF } from '@/content/sections';
import { resumeProjects, resumeSkills } from '@/content/selectors';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: `CV — ${profile.name}, ${profile.role}`,
  description: `CV for ${profile.name}, ${profile.role} at ${profile.employer} in ${profile.location}.`,
  path: CV_HREF,
});

// A print-optimised, single-column CV rendered from the same content as the home page.
// The downloadable PDF is this page, printed by scripts/build-cv-pdf.mjs (D34); @media print in
// globals.css hides the site chrome.
export default function ResumePage() {
  return (
    <div className="resume-page">
      <ResumeToolbar pdfHref={siteConfig.cvPdf} />
      <article className="resume">
        <ResumeHeader profile={profile} siteUrl={siteConfig.url} />
        <ResumeSummary text={profile.resumeSummary} />
        <ResumeSkills groups={resumeSkills(skills)} />
        <ResumeExperience jobs={experience} />
        <ResumeProjects entries={resumeProjects(featuredProject, projects, siteConfig.url)} />
        <ResumeEducation education={education} />
      </article>
    </div>
  );
}
