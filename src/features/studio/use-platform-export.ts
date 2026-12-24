import { useMutation } from '@tanstack/react-query';
import { CropperContext } from '@zriz/react';
import { use } from 'react';

import { platforms } from '@/platforms/specs';
import type { PlatformSpec } from '@/platforms/types';
import { useRoutePlatform } from '@/platforms/use-route-platform';
import { downloadForPlatform } from './export-crop';
import { useStudio } from './studio-context';

export type PlatformExport = ReturnType<typeof usePlatformExport>;

export function usePlatformExport() {
  const cropper = use(CropperContext);
  const { exportPlatformId } = useStudio();
  const routePlatform = useRoutePlatform();

  const platform: PlatformSpec =
    routePlatform ??
    platforms.find(({ id }) => id === exportPlatformId) ??
    platforms[0];

  const { mutate, isPending, isError } = useMutation({
    mutationFn: async () => {
      if (cropper) {
        await downloadForPlatform(cropper, platform);
      }
    }
  });

  return {
    platform,
    isPlatformRoute: Boolean(routePlatform),
    exportPhoto: () => mutate(),
    isExporting: isPending,
    hasFailed: isError
  };
}
