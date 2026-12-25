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

  const structuredData =
    path === '/'
      ? {
          '@context': 'https://schema.org',
          '@graph': [
            { '@type': 'WebSite', name: APP_NAME, url },
            {
              '@type': 'WebApplication',
              name: APP_NAME,
              url,
              description,
              applicationCategory: 'MultimediaApplication',
              operatingSystem: 'Any',
              offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' }
            }
          ]
        }
      : {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: APP_NAME,
              item: `${SITE_URL}/`
            },
            ...(path.startsWith('/crop/')
              ? [
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'Image cropper',
                    item: SITE_URL + '/crop'
                  }
                ]
              : []),
            {
              '@type': 'ListItem',
              position: path.startsWith('/crop/') ? 3 : 2,
              name: title,
              item: url
            }
          ]
        };

  return {
    meta: [
      { title: fullTitle },
      { name: 'description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: APP_NAME },
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: description },
      ...(url
        ? [
            { property: 'og:url', content: url },
            { property: 'og:image', content: `${SITE_URL}/share.png` },
            { property: 'og:image:width', content: '1200' },
            { property: 'og:image:height', content: '630' },
            {
              property: 'og:image:alt',
              content: 'cropt showing the same profile picture at four sizes'
            },
            { name: 'twitter:card', content: 'summary_large_image' },
            { 'script:ld+json': structuredData }
          ]
        : [])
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
