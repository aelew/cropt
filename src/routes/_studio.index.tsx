import { createFileRoute, Link } from '@tanstack/react-router';
import { ChevronRightIcon } from 'lucide-react';

import { pageHead } from '@/lib/meta';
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
      <div className="gap-6 @2xl:columns-2">
        {platforms.map((spec) => {
          const Glance = glances[spec.id];

          return (
            <Link
              key={spec.id}
              to={spec.path}
              aria-label={`Open ${spec.name} previews`}
              className="group focus-visible:ring-ring mb-6 block break-inside-avoid rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-offset-4"
            >
              <div className="flex items-center justify-between pb-2">
                <h3 className="font-semibold">{spec.name}</h3>
                <span className="text-muted-foreground group-hover:text-foreground flex items-center gap-0.5 text-sm transition-colors">
                  All previews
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
