import { useMutation } from '@tanstack/react-query';
import { CropperContext } from '@zriz/react';
import { use, useEffect } from 'react';

import { platforms } from '@/platforms/specs';
import type { PlatformSpec } from '@/platforms/types';
import { useRoutePlatform } from '@/platforms/use-route-platform';
import { downloadForPlatform } from './export-crop';
import { useStudio } from './studio-context';

const SAVED_DURATION = 2000;

export type PlatformExport = ReturnType<typeof usePlatformExport>;

export function usePlatformExport() {
  const cropper = use(CropperContext);
  const { exportPlatformId } = useStudio();
  const routePlatform = useRoutePlatform();

  const platform: PlatformSpec =
    routePlatform ??
    platforms.find(({ id }) => id === exportPlatformId) ??
    platforms[0];

  const { mutate, reset, isPending, isError, isSuccess } = useMutation({
    // exports run in the browser, so they must not wait for a connection
    networkMode: 'always',
    mutationFn: async () => {
      if (cropper) {
        await downloadForPlatform(cropper, platform);
      }
    }
  });

  useEffect(() => {
    if (!isSuccess) return;

    const timer = setTimeout(reset, SAVED_DURATION);

    return () => clearTimeout(timer);
  }, [isSuccess, reset]);

  return {
    platform,
    isPlatformRoute: Boolean(routePlatform),
    exportPhoto: () => mutate(),
    isExporting: isPending,
    hasSaved: isSuccess,
    hasFailed: isError
  };
}
