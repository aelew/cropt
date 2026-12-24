import { useLocation } from '@tanstack/react-router';

import { platforms } from './specs';

// undefined means the current page does not belong to a platform
export function useRoutePlatform() {
  const pathname = useLocation({ select: (location) => location.pathname });

  return platforms.find(({ path }) => path === pathname);
}
