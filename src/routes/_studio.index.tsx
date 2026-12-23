import { createFileRoute, Link } from '@tanstack/react-router';
import { ChevronRightIcon } from 'lucide-react';
import type { CSSProperties } from 'react';

import { pageHead } from '@/lib/meta';
import { DimensionLine } from '@/platforms/dimension-line';
import { glances } from '@/platforms/glances';
import { MockSurface } from '@/platforms/mock';
import { SchemeToggle } from '@/platforms/scheme-toggle';
import { platforms } from '@/platforms/specs';

export const Route = createFileRoute('/_studio/')({
  head: () =>
    pageHead({
      title: 'Profile Picture Preview',
      description:
        'Crop your photo and see it at real size on Instagram, Discord, X, LinkedIn, TikTok and YouTube before you upload it. Your photo stays on your device.',
      path: '/'
    }),
  component: Home
});

function Home() {
  return (
    <div className="@container">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="headline text-xl text-balance md:text-2xl">
          Where people see it
        </h2>
        <SchemeToggle />
      </div>
      {/* flows down each column, so post mockups pair up and headings share a line */}
      <div
        className="grid gap-x-6 gap-y-8 @2xl:grid-flow-col @2xl:grid-cols-2 @2xl:grid-rows-[repeat(var(--rows),auto)]"
        style={{ '--rows': Math.ceil(platforms.length / 2) } as CSSProperties}
      >
        {platforms.map((spec) => {
          const Glance = glances[spec.id];
          const sizes = Object.values(spec.avatars).map(({ size }) => size);
          const smallest = Math.min(...sizes);
          const largest = Math.max(...sizes);

          return (
            <Link
              key={spec.id}
              to={spec.path}
              aria-label={`Open ${spec.name} previews, ${smallest} to ${largest} px`}
              className="group focus-visible:ring-ring min-w-0 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-offset-4"
            >
              <div className="flex items-center justify-between pb-2">
                <h3 className="font-semibold">{spec.name}</h3>
                <span className="text-muted-foreground group-hover:text-foreground flex items-center gap-2 text-sm tabular-nums transition-colors">
                  <DimensionLine size={smallest} className="border-current" />
                  {smallest} to {largest} px
                  <ChevronRightIcon aria-hidden className="size-4" />
                </span>
              </div>
              <MockSurface
                spec={spec}
                className="group-hover:border-ring overflow-hidden rounded-xl border transition-colors"
              >
                <Glance />
              </MockSurface>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
