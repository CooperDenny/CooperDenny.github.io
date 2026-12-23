import type { Metadata, Viewport } from 'next';
import { siteConfig } from '@/config/site';
import { contactChannels } from '@/content/selectors';
import type { Education, Profile } from '@/content/types';

const shareDescription =
  'Data Scientist at PlayHQ: machine learning, analytics engineering and an embedded analytics product used by 50,000+ people. CV and projects, including an out-of-sample-validated AFL Brownlow prediction model.';

const { src, width, height, alt } = siteConfig.shareImage;
const shareImage = { url: src, width, height, alt };

/** Site-wide `<head>` metadata: title, description, canonical URL, Open Graph and Twitter cards. */
export function siteMetadata(profile: Profile): Metadata {
  return {
    metadataBase: new URL(siteConfig.url),
    title: siteConfig.title,
    description: siteConfig.description,
    keywords: [
      profile.name,
      profile.role,
      'Melbourne',
      'Australia',
      profile.employer,
      'Sports Analytics',
      'AFL Brownlow',
      'Machine Learning',
      'SQL',
      'Python',
      'dbt',
      'Snowflake',
      'Tableau',
      'Data Science Portfolio',
    ],
    authors: [{ name: profile.name }],
    robots: { index: true, follow: true },
    alternates: { canonical: '/' },
    icons: { icon: '/favicon.svg', apple: '/apple-touch-icon.png' },
    openGraph: {
      type: 'website',
      url: '/',
      title: siteConfig.title,
      description: shareDescription,
      images: [shareImage],
      locale: 'en_AU',
    },
    twitter: {
      card: 'summary_large_image',
      title: siteConfig.title,
      description:
        'Data Scientist at PlayHQ. CV and projects in statistical modelling, product analytics and analytics engineering.',
      images: [shareImage],
      creator: profile.contact.x.handle,
    },
  };
}

/** `<head>` metadata for a page other than the home page, so its link preview shows its own title and URL. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', url: path, title, description, images: [shareImage], locale: 'en_AU' },
    twitter: { card: 'summary_large_image', title, description, images: [shareImage] },
  };
}

/** Mobile browser chrome matches the nav band. */
export const siteViewport: Viewport = {
  themeColor: siteConfig.themeColor,
  colorScheme: 'light',
};

/** schema.org Person, built from the same content as the page. */
export function personJsonLd(profile: Profile, education: Education) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    url: siteConfig.url,
    image: `${siteConfig.url}${profile.photo}`,
    jobTitle: profile.role,
    worksFor: { '@type': 'Organization', name: profile.employer },
    alumniOf: { '@type': 'CollegeOrUniversity', name: education.institution },
    address: { '@type': 'PostalAddress', addressLocality: 'Melbourne', addressRegion: 'VIC', addressCountry: 'AU' },
    email: `mailto:${profile.contact.email}`,
    sameAs: contactChannels(profile.contact)
      .filter((ch) => ch.key !== 'email')
      .map((ch) => ch.href),
    knowsAbout: ['Data Science', 'Machine Learning', 'Sports Analytics', 'SQL', 'Python', 'R', 'dbt', 'Snowflake', 'Tableau'],
  };
}
