import { createFileRoute, Link } from '@tanstack/react-router';
import { ChevronRightIcon } from 'lucide-react';

import { buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { pageHead } from '@/lib/meta';
import { SchemeToggle } from '@/platforms/scheme-toggle';
import { SizeStrip } from '@/platforms/size-strip';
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
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
          Profile picture preview
        </h1>
        <SchemeToggle />
      </div>
      <p className="text-muted-foreground mt-2 max-w-lg text-pretty">
        Crop your photo once and check it at the real size of every place it
        shows up. The smallest ones decide whether people recognize you.
      </p>

      <div className="mt-6 flex flex-col gap-5">
        {platforms.map((spec) => (
          <Card key={spec.id} className="gap-0 py-0">
            <div className="flex items-center justify-between gap-4 border-b py-2 pr-2 pl-4 md:pl-6">
              <h2 className="text-base font-semibold">{spec.name}</h2>
              <Link
                to={spec.path}
                aria-label={`Open ${spec.name} previews`}
                className={buttonVariants({
                  variant: 'ghost',
                  className: 'max-md:h-11'
                })}
              >
                Open previews
                <ChevronRightIcon data-icon="inline-end" />
              </Link>
            </div>
            <SizeStrip spec={spec} />
          </Card>
        ))}
      </div>
    </>
  );
}
