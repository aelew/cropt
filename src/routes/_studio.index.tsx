import { createFileRoute, Link } from '@tanstack/react-router';
import { ChevronRightIcon } from 'lucide-react';
import type { CSSProperties } from 'react';

import { Avatar } from '@/components/avatar';
import { PlatformLogo } from '@/components/platform-logo';
import { pageHead } from '@/lib/meta';
import { cn } from '@/lib/utils';
import { avatarBacking } from '@/platforms/avatar-backing';
import { DimensionLine } from '@/platforms/dimension-line';
import { glances } from '@/platforms/glances';
import { MockSurface } from '@/platforms/mock';
import { SchemeToggle } from '@/platforms/scheme-toggle';
import { SizeGuide } from '@/platforms/size-guide';
import {
  discord,
  instagram,
  linkedin,
  platforms,
  tiktok,
  x,
  youtube
} from '@/platforms/specs';
import type { Platform } from '@/platforms/specs';

export const Route = createFileRoute('/_studio/')({
  head: () =>
    pageHead({
      title: 'Free Profile Picture Preview & Crop Tool',
      description:
        'Preview your profile picture at different sizes across seven social platforms. Crop and export it for free in your browser. No account or photo upload needed.',
      path: '/'
    }),
  component: Home
});

function Home() {
  return (
    <div className="@container">
      <SizeComparison />
      <div className="mb-3 flex items-center justify-between gap-4 md:mb-4">
        <h2 className="headline-sm text-lg text-balance">Platform previews</h2>
        <SchemeToggle />
      </div>
      {/* fill by column so the post mockups and card headings line up in pairs */}
      <div
        className="grid gap-x-6 gap-y-6 md:gap-y-8 @2xl:grid-flow-col @2xl:grid-cols-2 @2xl:grid-rows-[repeat(var(--rows),auto)]"
        style={{ '--rows': Math.ceil(platforms.length / 2) } as CSSProperties}
      >
        {platforms.map((spec) => (
          <PlatformCard key={spec.id} spec={spec} />
        ))}
      </div>
      <SizeGuide />
    </div>
  );
}

interface PlatformCardProps {
  spec: Platform;
}

function PlatformCard({ spec }: PlatformCardProps) {
  const Glance = glances[spec.id];
  const sizes = Object.values(spec.avatars).map(({ size }) => size);
  const smallest = Math.min(...sizes);
  const largest = Math.max(...sizes);

  return (
    <Link
      to={spec.path}
      aria-label={`View ${spec.name} previews, ${smallest} to ${largest} px`}
      className="group focus-visible:ring-ring focus-visible:ring-offset-background min-w-0 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-offset-4"
    >
      <div className="flex items-center justify-between pb-2">
        <h3 className="flex items-center gap-2 text-sm font-medium tracking-tight">
          <PlatformLogo id={spec.id} className="size-4 shrink-0" />
          {spec.name}
        </h3>
        <span className="text-muted-foreground group-hover:text-foreground group-focus-visible:text-foreground flex items-center gap-1 font-mono text-xs tabular-nums transition-colors">
          {smallest}–{largest} px
          <ChevronRightIcon strokeWidth={1.5} className="size-4" />
        </span>
      </div>
      <MockSurface
        excludeFromSnippet
        spec={spec}
        className="group-hover:border-foreground/40 group-focus-visible:border-ring overflow-hidden rounded-xl border transition-colors"
      >
        <Glance />
      </MockSurface>
    </Link>
  );
}

const examples = [
  { platform: instagram, avatar: instagram.avatars.profile },
  {
    platform: discord,
    avatar: discord.avatars.popout,
    visibility: '@max-md:hidden'
  },
  { platform: linkedin, avatar: linkedin.avatars.post },
  {
    platform: youtube,
    avatar: youtube.avatars.home,
    visibility: '@max-xl:hidden'
  },
  {
    platform: tiktok,
    avatar: tiktok.avatars.comment,
    visibility: '@max-2xl:hidden'
  },
  { platform: x, avatar: x.avatars.quote }
];

function SizeComparison() {
  return (
    <ul
      aria-label="Desktop avatar sizes"
      className="mb-6 flex flex-wrap items-end justify-between gap-2 border-b pb-6 @max-[300px]:gap-1 @md:px-4 @2xl:px-6"
    >
      {examples.map(({ platform, avatar, visibility }, index) => (
        <li
          key={platform.id}
          className={cn('flex flex-col items-center text-center', visibility)}
          style={avatarBacking(platform)}
        >
          <Avatar size={avatar.size} priority={index === 0} />
          <DimensionLine
            size={avatar.size}
            className="border-muted-foreground/50 my-2"
          />
          <span className="font-mono text-xs tabular-nums">
            {avatar.size} px
          </span>
          <span className="mt-2 text-[13px] font-medium tracking-tight">
            {platform.name}
          </span>
          <span className="text-muted-foreground text-xs @max-[300px]:sr-only">
            {avatar.label}
          </span>
        </li>
      ))}
    </ul>
  );
}
