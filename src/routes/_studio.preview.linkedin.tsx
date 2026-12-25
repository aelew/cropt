import { createFileRoute } from '@tanstack/react-router';

import { platformHead } from '@/lib/meta';
import { PlatformPage } from '@/platforms/platform-page';
import { linkedinViews } from '@/platforms/previews/linkedin';
import { linkedin } from '@/platforms/specs';

export const Route = createFileRoute('/_studio/preview/linkedin')({
  head: () => platformHead(linkedin),
  component: () => <PlatformPage spec={linkedin} views={linkedinViews} />
});
