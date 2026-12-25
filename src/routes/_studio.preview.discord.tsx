import { createFileRoute } from '@tanstack/react-router';

import { platformHead } from '@/lib/meta';
import { PlatformPage } from '@/platforms/platform-page';
import { discordViews } from '@/platforms/previews/discord';
import { discord } from '@/platforms/specs';

export const Route = createFileRoute('/_studio/preview/discord')({
  head: () => platformHead(discord),
  component: () => <PlatformPage spec={discord} views={discordViews} />
});
