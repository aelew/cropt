import { createFileRoute } from '@tanstack/react-router';

import { platformHead } from '@/lib/meta';
import { PlatformPage } from '@/platforms/platform-page';
import { xViews } from '@/platforms/previews/x';
import { x } from '@/platforms/specs';

export const Route = createFileRoute('/_studio/preview/twitter')({
  head: () => platformHead(x),
  component: () => <PlatformPage spec={x} views={xViews} />
});
