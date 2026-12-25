import { createFileRoute } from '@tanstack/react-router';

import { platformHead } from '@/lib/meta';
import { PlatformPage } from '@/platforms/platform-page';
import { tiktokViews } from '@/platforms/previews/tiktok';
import { tiktok } from '@/platforms/specs';

export const Route = createFileRoute('/_studio/preview/tiktok')({
  head: () => platformHead(tiktok),
  component: () => <PlatformPage spec={tiktok} views={tiktokViews} />
});
