import { cn } from 'cn';
import type { CSSProperties, PropsWithChildren, ReactNode } from 'react';

import { useStudio } from '@/features/studio/studio-context';
import { avatarBacking } from './avatar-backing';
import { EditingContext } from './identity-context';
import type { PlatformColors, PlatformSpec } from './types';

interface MockSurfaceProps extends PropsWithChildren {
  spec: PlatformSpec;
  editable?: boolean;
  excludeFromSnippet?: boolean;
  className?: string;
}

export function MockSurface({
  spec,
  className,
  children,
  editable = false,
  excludeFromSnippet
}: MockSurfaceProps) {
  const { previewScheme } = useStudio();
  const { light, dark } = spec.colors;

  // CSS picks the color so prerendered mockups match the site theme before hydration
  const pick = (getColor: (colors: PlatformColors) => string) =>
    `var(--mock-hide-light, ${getColor(light)}) var(--mock-hide-dark, ${getColor(dark)})`;

  return (
    <div
      data-nosnippet={excludeFromSnippet ? '' : undefined}
      data-mock-scheme={previewScheme ?? 'system'}
      className={cn(
        'text-mock-ink bg-mock-surface @container text-pretty',
        className
      )}
      style={
        {
          ...avatarBacking(spec),
          '--mock-page': pick(({ page }) => page),
          '--mock-surface': pick(({ surface }) => surface),
          '--mock-ink': pick(({ ink }) => ink),
          '--mock-strong': pick(({ strong, ink }) => strong ?? ink),
          '--mock-online': pick(({ online, accent }) => online ?? accent),
          '--mock-display': spec.displayFont ?? spec.font,
          '--mock-dim': pick(({ dim }) => dim),
          '--mock-line': pick(({ line }) => line),
          '--mock-fill': pick(({ fill }) => fill),
          '--mock-bubble': pick(({ bubble, fill }) => bubble ?? fill),
          '--mock-raised': pick(({ raised }) => raised),
          '--mock-accent': pick(({ accent }) => accent),
          '--mock-link': pick(({ link }) => link),
          fontFamily: spec.font
        } as CSSProperties
      }
    >
      <EditingContext value={{ platform: spec.id, editable }}>
        {children}
      </EditingContext>
    </div>
  );
}

interface TextProps {
  className?: string;
  children?: ReactNode;
}

export function Name({ className, children }: TextProps) {
  return <span className={cn('font-semibold', className)}>{children}</span>;
}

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
  tone?: number;
}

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

const SCENES = [
  <>
    <rect width="120" height="120" fill="#f6d9b8" />
    <circle cx="82" cy="48" r="11" fill="#fff4dc" />
    <path d="M0 74 30 50l22 18 24-26 44 36v42H0z" fill="#b99a96" />
    <path d="M0 90c24-16 46-2 66-8s36-14 54-6v44H0z" fill="#6d7f74" />
    <path d="M0 106c30-12 60 4 120-10v24H0z" fill="#3f574e" />
  </>,
  <>
    <rect width="120" height="120" fill="#cfe3ea" />
    <rect y="62" width="120" height="58" fill="#5d93a8" />
    <path d="M0 74h120v6H0zM0 92h120v4H0z" fill="#79a9ba" />
    <path d="m58 62 14-34v34z" fill="#fdfaf3" />
    <path d="M54 62V36L42 62z" fill="#e7b36c" />
    <path d="M38 66h42l-6 9H46z" fill="#7c4a37" />
  </>,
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
  <>
    <rect width="120" height="120" fill="#d9c3a7" />
    <path d="M0 0h54l-20 120H0z" fill="#cdb492" />
    <circle cx="70" cy="66" r="29" fill="#f7f2e8" />
    <circle cx="70" cy="66" r="20" fill="#e5dccb" />
    <circle cx="70" cy="66" r="16" fill="#6b4430" />
    <path d="M14 30h26v36H14z" fill="#476a6f" transform="rotate(-12 27 48)" />
  </>,
  <>
    <rect width="120" height="120" fill="#a9d0d6" />
    <path d="M0 68 24 48h28l10 12h26l12-16h20v76H0z" fill="#c9744f" />
    <path d="M0 78h120v42H0z" fill="#e2b178" />
    <path d="m56 78 8 0 26 42H34z" fill="#5a5552" />
    <path d="m59.500 84h1.500l1 8h-3.500zM58 98h5l1 12h-7z" fill="#f4e7c8" />
  </>,
  <>
    <rect width="120" height="120" fill="#bfe0ee" />
    <path d="M0 58 24 34l16 14 24-28 26 28 12-10 18 16v12H0z" fill="#7f93ab" />
    <path
      d="m64 20 15 16-7-2-6 7-6-6-8 1zM24 34l9 8-6-1-4 4-7-3zM102 38l9 8-7-1-8-2z"
      fill="#fbfdfe"
    />
    <path d="M0 58c22-6 42 0 62-3s40-3 58 1v10H0z" fill="#3f6656" />
    <path d="M0 64h120v56H0z" fill="#3f83a3" />
    <path d="M0 84c34-6 76 4 120-3v39H0z" fill="#5fabb5" />
    <path d="M0 102c36-8 78 4 120-5v23H0z" fill="#9bd0c8" />
    <path
      d="M48 104c1-9 9-12 16-9 6 2 8 6 8 11zM70 108c1-8 8-11 14-8s8 5 8 10z"
      fill="#c3b9a9"
    />
    <path d="M23 88h4v22h-4z" fill="#5b4033" />
    <path d="m25 36 9 20h-4l8 18h-5l8 18H9l8-18h-5l8-18h-4z" fill="#31574a" />
  </>,
  <>
    <rect width="120" height="120" fill="#d8b48f" />
    <path d="M0 0h46L26 120H0z" fill="#cba57f" />
    <circle cx="60" cy="62" r="43" fill="#efe8da" />
    <path d="m86 36 14-14 9 9-14 14z" fill="#fdfaf3" />
    <circle cx="60" cy="62" r="34" fill="#fdfaf3" />
    <circle cx="60" cy="62" r="28" fill="#86a64a" />
    <path
      d="M42 62a18 18 0 0 1 36 0 13 13 0 0 1-26 0 8 8 0 0 1 16 0"
      fill="none"
      stroke="#c3d592"
      strokeWidth="4"
      strokeLinecap="round"
    />
  </>,
  <>
    <rect width="120" height="120" fill="#b5dcf0" />
    <circle cx="97" cy="22" r="9" fill="#fff1c2" />
    <path
      d="M14 32a7 7 0 0 1 13-3 6 6 0 0 1 9 5 4 4 0 0 1-1 8H15a5 5 0 0 1-1-10zM68 24a5 5 0 0 1 9-2 4 4 0 0 1 5 7H69a3 3 0 0 1-1-5z"
      fill="#fbfdfe"
    />
    <path
      d="M0 66h10V54h14v16h14V48h12v18h16V44h14v20h12V52h14v14h14v54H0z"
      fill="#93b7cb"
    />
    <path
      d="M0 78h18V58h18v26h12V64h4l6-34 6 34h4v18h14V60h18v22h20v38H0z"
      fill="#e9ddcb"
    />
    <path
      d="M23 64h3v4h-3zm6 0h3v4h-3zm-6 9h3v4h-3zm6 0h3v4h-3zM87 66h3v4h-3zm7 0h3v4h-3zm-7 9h3v4h-3zm7 0h3v4h-3zM54 70h3v4h-3zm6 0h3v4h-3zm-6 9h3v4h-3zm6 0h3v4h-3z"
      fill="#7fa3b8"
    />
    <path d="M0 96c14-8 26-6 40-2s28-6 44-4 24 2 36-2v32H0z" fill="#7fa571" />
    <path d="M0 108c30-8 70 4 120-6v18H0z" fill="#5f8a5c" />
  </>
];

interface PictureProps {
  className?: string;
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
