import type { PlatformSpec } from '@/platforms/types';

export const APP_NAME = 'cropt';
export const REPO_URL = 'https://github.com/aelew/cropt';

const SITE_URL = (import.meta.env.VITE_BASE_URL ?? '').replace(/\/$/, '');

interface PageMeta {
  title: string;
  description: string;
  path: string;
}

export function pageHead({ title, description, path }: PageMeta) {
  const fullTitle = `${title} | ${APP_NAME}`;
  const url = SITE_URL && `${SITE_URL}${path}`;

  return {
    meta: [
      { title: fullTitle },
      { name: 'description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: APP_NAME },
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: description },
      { name: 'twitter:card', content: 'summary' },
      ...(url ? [{ property: 'og:url', content: url }] : [])
    ],
    links: url ? [{ rel: 'canonical', href: url }] : []
  };
}

export function platformHead({ name, description, path }: PlatformSpec) {
  return pageHead({
    title: `${name} Profile Picture Preview & Crop Tool`,
    description,
    path
  });
}
