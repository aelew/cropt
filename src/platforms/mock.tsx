import type { CSSProperties, PropsWithChildren, ReactNode } from 'react';

import { useStudio } from '@/features/studio/studio-context';
import { cn } from '@/lib/utils';
import type { PlatformSpec } from './types';

interface MockSurfaceProps extends PropsWithChildren {
  spec: PlatformSpec;
  className?: string;
}

/** Applies platform's colors and font to everything inside, in the selected preview scheme. */
export function MockSurface({ spec, className, children }: MockSurfaceProps) {
  const { previewScheme } = useStudio();
  const colors = spec.colors[previewScheme];

  return (
    <div
      data-mock-scheme={previewScheme}
      className={cn('text-mock-ink bg-mock-surface @container', className)}
      style={
        {
          '--mock-page': colors.page,
          '--mock-surface': colors.surface,
          '--mock-ink': colors.ink,
          '--mock-strong': colors.strong ?? colors.ink,
          '--mock-online': colors.online,
          '--mock-display': spec.displayFont ?? spec.font,
          '--mock-dim': colors.dim,
          '--mock-line': colors.line,
          '--mock-fill': colors.fill,
          '--mock-bubble': colors.bubble ?? colors.fill,
          '--mock-raised': colors.raised,
          '--mock-accent': colors.accent,
          '--mock-link': colors.link,
          fontFamily: spec.font
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}

interface TextProps {
  className?: string;
  children?: ReactNode;
}

export function Name({ className, children = 'yourname' }: TextProps) {
  return <span className={cn('font-semibold', className)}>{children}</span>;
}

/** Secondary text, such as times and counts. */
export function Meta({ className, children }: TextProps) {
  return (
    <span className={cn('text-mock-dim text-xs', className)}>{children}</span>
  );
}

const PEOPLE = [
  {
    ground: '#f3c98b',
    shirt: '#3d5a80',
    skin: '#8d5a3b',
    hair: '#2b1d17',
    hairline: 'M12 17c0-8 4-11 8-11s8 3 8 11c-2-4-4-5-8-5s-6 1-8 5z'
  },
  {
    ground: '#b9d3c2',
    shirt: '#e9e3d5',
    skin: '#f0c6a4',
    hair: '#a4552a',
    hairline:
      'M10 27c-1-13 2-21 10-21s11 8 10 21c-3 1-4 0-4-2l1-9c-4 0-8-1-10-4-1 3-3 4-4 5l1 8c0 2-1 3-4 2z'
  },
  {
    ground: '#c9c6e0',
    shirt: '#2f3e46',
    skin: '#d9a27a',
    hair: '#3b3a3c',
    hairline: 'M12 16c0-7 3-10 8-10s8 3 8 10l-2-4c-4 1-8 1-12-1z'
  },
  {
    ground: '#f0b7a4',
    shirt: '#6a994e',
    skin: '#5f3b26',
    hair: '#171214',
    hairline:
      'M20 4c8 0 12 5 11 12-1 4-2 5-3 5 0-5-2-8-8-8s-8 3-8 8c-1 0-2-1-3-5C8 9 12 4 20 4z'
  },
  {
    ground: '#9ec5d8',
    shirt: '#c8553d',
    skin: '#f3d3b5',
    hair: '#dcb364',
    hairline: 'M12 18c-1-8 2-12 8-12s9 4 8 12c-1-3-2-5-4-6-3 2-9 1-12 6z'
  }
];

interface StrangerProps {
  size: number;
  /** Picks a person, so neighbors differ. */
  tone?: number;
}

/** Everyone who is not the visitor. */
export function Stranger({ size, tone = 0 }: StrangerProps) {
  const { ground, shirt, skin, hair, hairline } = PEOPLE[tone % PEOPLE.length];

  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      aria-hidden
      className="shrink-0 rounded-full"
    >
      <rect width="40" height="40" fill={ground} />
      <path d="M5 42c0-9 6-14 15-14s15 5 15 14z" fill={shirt} />
      <path d="M16 22h8v7a4 4 0 0 1-8 0z" fill={skin} />
      <ellipse cx="20" cy="17.500" rx="7.500" ry="9" fill={skin} />
      <path d={hairline} fill={hair} />
    </svg>
  );
}

/** Plain landscapes for posts, videos and banners. */
const SCENES = [
  // hills at dawn
  <>
    <rect width="120" height="120" fill="#f6d9b8" />
    <circle cx="82" cy="48" r="11" fill="#fff4dc" />
    <path d="M0 74 30 50l22 18 24-26 44 36v42H0z" fill="#b99a96" />
    <path d="M0 90c24-16 46-2 66-8s36-14 54-6v44H0z" fill="#6d7f74" />
    <path d="M0 106c30-12 60 4 120-10v24H0z" fill="#3f574e" />
  </>,
  // sea
  <>
    <rect width="120" height="120" fill="#cfe3ea" />
    <rect y="62" width="120" height="58" fill="#5d93a8" />
    <path d="M0 74h120v6H0zM0 92h120v4H0z" fill="#79a9ba" />
    <path d="m58 62 14-34v34z" fill="#fdfaf3" />
    <path d="M54 62V36L42 62z" fill="#e7b36c" />
    <path d="M38 66h42l-6 9H46z" fill="#7c4a37" />
  </>,
  // forest cabin
  <>
    <rect width="120" height="120" fill="#dbe5dc" />
    <path
      d="m14 92 14-50 14 50zM76 92l15-58 15 58zM100 96l10-40 12 40z"
      fill="#4c6b58"
    />
    <path d="M0 88h120v32H0z" fill="#8aa07c" />
    <path d="M44 66h34v28H44z" fill="#9a5b3c" />
    <path d="m39 68 22-18 22 18z" fill="#4a3329" />
    <path d="M56 76h10v18H56z" fill="#f4cf86" />
  </>,
  // city at dusk
  <>
    <rect width="120" height="120" fill="#56597f" />
    <rect y="52" width="120" height="68" fill="#c58a86" />
    <path
      d="M0 70h16V50h16v24h12V38h18v34h10V56h20v18h10V46h18v74H0z"
      fill="#2d3150"
    />
    <path
      d="M50 46h4v4h-4zm0 10h4v4h-4zm30 8h4v4h-4zM22 58h4v4h-4zm86-4h4v4h-4zm0 12h4v4h-4z"
      fill="#f6d28b"
    />
  </>,
  // table with coffee
  <>
    <rect width="120" height="120" fill="#d9c3a7" />
    <path d="M0 0h54l-20 120H0z" fill="#cdb492" />
    <circle cx="70" cy="66" r="29" fill="#f7f2e8" />
    <circle cx="70" cy="66" r="20" fill="#e5dccb" />
    <circle cx="70" cy="66" r="16" fill="#6b4430" />
    <path d="M14 30h26v36H14z" fill="#476a6f" transform="rotate(-12 27 48)" />
  </>,
  // desert road
  <>
    <rect width="120" height="120" fill="#a9d0d6" />
    <path d="M0 68 24 48h28l10 12h26l12-16h20v76H0z" fill="#c9744f" />
    <path d="M0 78h120v42H0z" fill="#e2b178" />
    <path d="m56 78 8 0 26 42H34z" fill="#5a5552" />
    <path d="m59.500 84h1.500l1 8h-3.500zM58 98h5l1 12h-7z" fill="#f4e7c8" />
  </>
];

interface PictureProps {
  className?: string;
  /** Picks a scene, so neighbors differ. */
  variant?: number;
}

export function Picture({ className, variant = 0 }: PictureProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      className={cn('block w-full', className)}
    >
      {SCENES[variant % SCENES.length]}
    </svg>
  );
}
