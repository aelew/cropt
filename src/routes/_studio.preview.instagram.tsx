import { createFileRoute } from '@tanstack/react-router';

import { platformHead } from '@/lib/meta';
import { PlatformPage } from '@/platforms/platform-page';
import {
  instagramViews,
  StoryRingProvider
} from '@/platforms/previews/instagram';
import { instagram } from '@/platforms/specs';

export const Route = createFileRoute('/_studio/preview/instagram')({
  head: () => platformHead(instagram),
  component: () => (
    <StoryRingProvider>
      <PlatformPage spec={instagram} views={instagramViews} />
    </StoryRingProvider>
  )
});
