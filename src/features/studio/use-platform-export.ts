import { useMutation } from '@tanstack/react-query';
import { CropperContext } from '@zriz/react';
import { use, useEffect, useEffectEvent } from 'react';

import { platforms } from '@/platforms/specs';
import type { PlatformSpec } from '@/platforms/types';
import { useRoutePlatform } from '@/platforms/use-route-platform';
import { downloadForPlatform } from './export-crop';
import { useStudio } from './studio-context';

const SAVED_DURATION = 2000;

export type PlatformExport = ReturnType<typeof usePlatformExport>;

export function usePlatformExport() {
  const cropper = use(CropperContext);
  const { exportPlatformId, isLoading } = useStudio();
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

  const clearError = useEffectEvent(() => {
    if (isError) {
      reset();
    }
  });

  // an old error says nothing about a new photo or platform
  useEffect(() => {
    clearError();
  }, [isLoading, platform.id]);

  return {
    platform,
    isPlatformRoute: Boolean(routePlatform),
    exportPhoto: () => mutate(),
    isExporting: isPending,
    hasSaved: isSuccess,
    hasFailed: isError
  };
}
