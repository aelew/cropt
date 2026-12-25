import { createFileRoute } from '@tanstack/react-router';

import { platformHead } from '@/lib/meta';
import { PlatformPage } from '@/platforms/platform-page';
import { beliViews } from '@/platforms/previews/beli';
import { beli } from '@/platforms/specs';

export const Route = createFileRoute('/_studio/preview/beli')({
  head: () => platformHead(beli),
  component: () => <PlatformPage spec={beli} views={beliViews} />
});
