import { CropperContext, useCropperValue, useZoom } from '@zriz/react';
import { DownloadIcon } from 'lucide-react';
import { use } from 'react';

import { Button } from '@/components/ui/button';
import {
  NativeSelect,
  NativeSelectOption
} from '@/components/ui/native-select';
import { Spinner } from '@/components/ui/spinner';
import { cn } from '@/lib/utils';
import { platforms } from '@/platforms/specs';
import type { PlatformSpec } from '@/platforms/types';
import { ErrorAlert } from './error-alert';
import { useStudio } from './studio-context';
import { usePlatformExport } from './use-platform-export';
import type { PlatformExport } from './use-platform-export';

export function ExportPanel() {
  const platformExport = usePlatformExport();
  const { exportPlatformId, setExportPlatformId } = useStudio();

  return (
    <div className="flex gap-3 max-md:items-center max-md:justify-center md:flex-col">
      <div className="flex gap-2 max-md:contents">
        {!platformExport.isPlatformRoute && (
          <NativeSelect
            aria-label="Platform"
            className="shrink-0 [&_select]:h-11"
            value={exportPlatformId}
            onChange={(event) => setExportPlatformId(event.target.value)}
          >
            {platforms.map(({ id, name }) => (
              <NativeSelectOption key={id} value={id}>
                {name}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        )}

        {/* the dock bar already has an export button on phones */}
        <ExportButton
          {...platformExport}
          isCompact={!platformExport.isPlatformRoute}
          className="h-11 min-w-0 flex-1 max-md:hidden"
        />
      </div>
      <ExportSize spec={platformExport.platform} />
      {platformExport.hasFailed && (
        <div className="max-md:hidden">
          <ExportError />
        </div>
      )}
    </div>
  );
}

interface ExportButtonProps extends PlatformExport {
  // the select beside a compact button already shows the platform name
  isCompact?: boolean;
  className?: string;
}

export function ExportButton({
  platform,
  isExporting,
  exportPhoto,
  isCompact,
  className
}: ExportButtonProps) {
  return (
    <Button
      size="lg"
      disabled={isExporting}
      onClick={exportPhoto}
      className={cn('px-4', className)}
    >
      {isExporting ? (
        <Spinner data-icon="inline-start" />
      ) : (
        <DownloadIcon strokeWidth={1.5} data-icon="inline-start" />
      )}
      <span className="truncate">
        Export
        <span className={cn(isCompact && 'sr-only')}> for {platform.name}</span>
      </span>
    </Button>
  );
}

export function ExportError() {
  return (
    <ErrorAlert>
      The export did not finish. Try again, or use a smaller photo.
    </ErrorAlert>
  );
}

interface ExportSizeProps {
  spec: PlatformSpec;
}

function ExportSize({ spec: { name, upload } }: ExportSizeProps) {
  const cropper = use(CropperContext);
  const zoom = useZoom();

  // subscribe to finished edits so the reported size follows the crop
  useCropperValue();

  const cropWidth = cropper?.getPixelCrop()?.width ?? upload.size;
  const width = Math.min(Math.floor(cropWidth), upload.size);
  const widestCrop = Math.floor((cropWidth * zoom.value) / zoom.min);
  const reachable = Math.min(widestCrop, upload.size);
  const format = upload.type === 'image/png' ? 'PNG' : 'JPG';

  return (
    <p className="text-muted-foreground text-center text-xs text-balance tabular-nums md:text-sm">
      {width} × {width} {format}
      {reachable > width && `, zoom out for up to ${reachable}`}
      {reachable === width &&
        width < upload.size &&
        `, below the ${upload.size} suggested for ${name}`}
    </p>
  );
}
