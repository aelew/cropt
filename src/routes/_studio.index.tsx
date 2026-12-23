import { createFileRoute } from '@tanstack/react-router';

import { Avatar } from '@/components/avatar';
import { pageHead } from '@/lib/meta';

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
      <div className="mt-8 flex items-end gap-6">
        {[160, 48, 32].map((size) => (
          <Avatar key={size} size={size} />
        ))}
      </div>
    </>
  );
}
