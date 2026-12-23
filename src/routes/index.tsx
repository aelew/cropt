import { createFileRoute } from '@tanstack/react-router';

import { pageHead } from '@/lib/meta';

export const Route = createFileRoute('/')({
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
    <main className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-2xl font-semibold">Profile picture preview</h1>
    </main>
  );
}
