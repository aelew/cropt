import { useLocation } from '@tanstack/react-router';

import { platforms } from './specs';

export function useRoutePlatform() {
  const pathname = useLocation({ select: (location) => location.pathname });

  // the router ignores case when it matches routes
  return platforms.find(({ path }) => path === pathname.toLowerCase());
}
