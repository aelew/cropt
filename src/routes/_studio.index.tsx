import { createFileRoute, Link } from '@tanstack/react-router';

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
      <h1 className="text-3xl font-semibold tracking-tight">
        Profile picture preview
      </h1>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
        <p className="text-graphite max-w-lg">
          Crop your photo once and check it at the real size of every place it
          shows up. The smallest ones decide whether people recognize you.
        </p>
        <SchemeToggle />
      </div>

      <div className="mt-8 space-y-8">
        {platforms.map((spec) => (
          <section key={spec.id} aria-labelledby={spec.id}>
            <div className="mb-3 flex items-baseline justify-between gap-4">
              <h2 id={spec.id} className="text-xl font-semibold">
                {spec.name}
              </h2>
              <Link
                to={spec.path}
                className="text-graphite decoration-rule hover:text-ink hover:decoration-ink text-sm font-medium underline underline-offset-4"
              >
                Preview in {spec.name}
              </Link>
            </div>
            <SizeStrip spec={spec} />
          </section>
        ))}
      </div>
    </>
  );
}
