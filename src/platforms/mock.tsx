import type { CSSProperties, PropsWithChildren, ReactNode } from 'react';

import { useStudio } from '@/features/studio/studio-context';
import { cn } from '@/lib/utils';
import type { PlatformSpec } from './types';

interface MockSurfaceProps extends PropsWithChildren {
  spec: PlatformSpec;
  className?: string;
}

/** Applies platform's page color and selected preview scheme to everything inside. */
export function MockSurface({ spec, className, children }: MockSurfaceProps) {
  const { previewScheme } = useStudio();

  return (
    <div
      data-mock-scheme={previewScheme}
      className={cn('text-mock-ink @container bg-(--mock-surface)', className)}
      style={
        {
          '--mock-surface': spec.surface[previewScheme],
          '--mock-accent': spec.accent
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}

interface BarProps {
  className?: string;
}

/** Stands in for text that does not matter to the preview. */
export function Bar({ className }: BarProps) {
  return (
    <span className={cn('bg-mock-fill block h-2 rounded-full', className)} />
  );
}

const TONES = [
  ['#9db4c0', '#5c7885'],
  ['#d3b8a0', '#93735a'],
  ['#a9bf9f', '#637d59'],
  ['#c0aecb', '#7c678a']
];

interface StrangerProps {
  size: number;
  /** Picks a color pair, so neighbors differ. */
  tone?: number;
}

/** A plain figure for everyone who is not the visitor. */
export function Stranger({ size, tone = 0 }: StrangerProps) {
  const [ground, figure] = TONES[tone % TONES.length];

  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      aria-hidden
      className="shrink-0 rounded-full"
    >
      <rect width="40" height="40" fill={ground} />
      <circle cx="20" cy="16" r="7" fill={figure} />
      <path d="M6 40c0-9 6-14 14-14s14 5 14 14z" fill={figure} />
    </svg>
  );
}

interface PictureProps {
  className?: string;
  /** Shifts scene, so repeated pictures differ. */
  variant?: number;
}

/** A cut-paper landscape in platform's accent, used for posts and videos. */
export function Picture({ className, variant = 0 }: PictureProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      // keeps sun out of wide banners instead of cutting through it
      preserveAspectRatio="xMidYMax slice"
      aria-hidden
      className={cn('block w-full', className)}
    >
      <rect width="120" height="120" className="fill-mock-scene-sky" />
      <circle
        cx={34 + variant * 26}
        cy={40 - variant * 5}
        r="13"
        className="fill-mock-scene-sun"
      />
      <path
        d={
          variant % 2 === 0
            ? 'M0 84 38 52l30 26 22-16 30 24v34H0z'
            : 'M0 66l26 14 34-34 32 34 28-12v52H0z'
        }
        className="fill-mock-scene-far"
      />
      <path
        d="M0 98c30-16 54 4 78-4s30-12 42-8v34H0z"
        className="fill-mock-scene-near"
      />
    </svg>
  );
}

interface NameProps {
  className?: string;
  children?: ReactNode;
}

export function Name({ className, children = 'yourname' }: NameProps) {
  return (
    <span className={cn('text-sm leading-tight font-semibold', className)}>
      {children}
    </span>
  );
}

export function Meta({ className, children }: NameProps) {
  return (
    <span className={cn('text-mock-dim text-xs', className)}>{children}</span>
  );
}
