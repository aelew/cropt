import { useLocation } from '@tanstack/react-router';

import { platforms } from './specs';

export function useRoutePlatform() {
  const pathname = useLocation({ select: (location) => location.pathname });

  return platforms.find(({ path }) => path === pathname);
}
