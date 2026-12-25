import { createFileRoute } from '@tanstack/react-router';

import { platformHead } from '@/lib/meta';
import { PlatformPage } from '@/platforms/platform-page';
import { berealViews } from '@/platforms/previews/bereal';
import { bereal } from '@/platforms/specs';

export const Route = createFileRoute('/_studio/preview/bereal')({
  head: () => platformHead(bereal),
  component: () => <PlatformPage spec={bereal} views={berealViews} />
});
