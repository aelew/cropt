import { createFileRoute } from '@tanstack/react-router';

import { platformHead } from '@/lib/meta';
import { PlatformPage } from '@/platforms/platform-page';
import { youtubeViews } from '@/platforms/previews/youtube';
import { youtube } from '@/platforms/specs';

export const Route = createFileRoute('/_studio/preview/youtube')({
  head: () => platformHead(youtube),
  component: () => <PlatformPage spec={youtube} views={youtubeViews} />
});
