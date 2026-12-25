import { useSyncExternalStore } from 'react';

// covers every width below the Tailwind md breakpoint
export const PHONE_QUERY = '(width < 48rem)';

export function usePixelRatio() {
  return useSyncExternalStore(
    subscribeToPixelRatio,
    () => window.devicePixelRatio,
    () => 1
  );
}

function subscribeToPixelRatio(onChange: () => void) {
  let query: MediaQueryList;

  // each query matches one ratio, so every change needs a new query
  const watch = () => {
    query = matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
    query.addEventListener('change', handleChange, { once: true });
  };

  const handleChange = () => {
    watch();
    onChange();
  };

  watch();

  return () => query.removeEventListener('change', handleChange);
}
