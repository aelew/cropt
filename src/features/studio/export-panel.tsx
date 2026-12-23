import { useMutation } from '@tanstack/react-query';
import { useLocation } from '@tanstack/react-router';
import { CropperContext, useCropperValue } from '@zriz/react';
import { Download } from 'lucide-react';
import { use, useState } from 'react';

import { platforms } from '@/platforms/specs';
import type { PlatformSpec } from '@/platforms/types';
import { downloadForPlatform } from './export-crop';

export function ExportPanel() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const routePlatform = platforms.find(({ path }) => path === pathname);

  // homepage covers every platform, so visitor picks one there
  const [pickedId, setPickedId] = useState<string>(platforms[0].id);
  const platform: PlatformSpec =
    routePlatform ??
    platforms.find(({ id }) => id === pickedId) ??
    platforms[0];

  const cropper = use(CropperContext);
  const exportMutation = useMutation({
    mutationFn: async (spec: PlatformSpec) => {
      if (cropper) {
        await downloadForPlatform(cropper, spec);
      }
    }
  });

  return (
    <div className="border-rule mt-4 border-t pt-4">
      {!routePlatform && (
        <label className="mb-3 flex items-center justify-between gap-3 text-sm font-medium">
          Export for
          <select
            value={platform.id}
            onChange={(event) => setPickedId(event.target.value)}
            className="border-rule bg-sheet h-10 rounded-lg border px-3 font-medium"
          >
            {platforms.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </label>
      )}
      <button
        type="button"
        aria-disabled={exportMutation.isPending}
        onClick={() => {
          if (!exportMutation.isPending) {
            exportMutation.mutate(platform);
          }
        }}
        className="bg-crayon flex h-12 w-full items-center justify-center gap-2 rounded-lg font-semibold text-[#1c2028] transition-transform active:scale-98 aria-disabled:opacity-70"
      >
        <Download size={18} aria-hidden />
        {exportMutation.isPending ? 'Exporting' : `Export for ${platform.name}`}
      </button>
      <ExportSize spec={platform} />
      <p role="status" className="text-alert text-sm not-empty:mt-2">
        {exportMutation.isError &&
          'The export did not finish. Reload the page and try again, or use a smaller photo.'}
      </p>
    </div>
  );
}

interface ExportSizeProps {
  spec: PlatformSpec;
}

/** States the size the file will really have, since exports never scale up. */
function ExportSize({ spec: { upload } }: ExportSizeProps) {
  const cropper = use(CropperContext);

  // renders again after each finished edit
  useCropperValue();

  const cropWidth = Math.floor(cropper?.getPixelCrop()?.width ?? upload.size);
  const width = Math.min(cropWidth, upload.size);
  const format = upload.type === 'image/png' ? 'PNG' : 'JPG';

  return (
    <p className="text-graphite mt-2 text-center text-sm tabular-nums">
      {width} × {width} {format}
      {width < upload.size && `, zoom out for up to ${upload.size}`}
    </p>
  );
}
