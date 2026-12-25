import { CropperContext, useCropperValue, useZoom } from '@zriz/react';
import { CheckIcon, DownloadIcon, TriangleAlertIcon } from 'lucide-react';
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
import { UploadGuide } from './upload-guide';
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
            className="shrink-0 max-md:[&_select]:h-11"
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
          className="h-9 min-w-0 flex-1 max-md:hidden"
        />
      </div>
      <div className="flex flex-col gap-1">
        <ExportSize spec={platformExport.platform} />
        <div className="max-md:hidden">
          <UploadGuide spec={platformExport.platform} />
        </div>
      </div>
      {platformExport.hasFailed && (
        <div className="max-md:hidden">
          <ExportError />
        </div>
      )}
    </div>
  );
}

interface ExportButtonProps extends PlatformExport {
  isCompact?: boolean;
  className?: string;
}

export function ExportButton({
  platform,
  isExporting,
  hasSaved,
  exportPhoto,
  isCompact,
  className
}: ExportButtonProps) {
  const { isLoading } = useStudio();

  return (
    <Button
      size="lg"
      disabled={isExporting || isLoading}
      onClick={exportPhoto}
      className={cn('px-4', className)}
    >
      <ExportIcon isExporting={isExporting} hasSaved={hasSaved} />
      <span aria-live="polite" className="truncate">
        {hasSaved ? (
          'Saved'
        ) : (
          <>
            Export
            <span className={cn('max-[380px]:sr-only', isCompact && 'sr-only')}>
              {' '}
              for {platform.name}
            </span>
          </>
        )}
      </span>
    </Button>
  );
}

type ExportIconProps = Pick<PlatformExport, 'isExporting' | 'hasSaved'>;

function ExportIcon({ isExporting, hasSaved }: ExportIconProps) {
  if (isExporting) {
    return <Spinner data-icon="inline-start" />;
  }

  const Icon = hasSaved ? CheckIcon : DownloadIcon;

  return <Icon strokeWidth={1.5} data-icon="inline-start" />;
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

function ExportSize({ spec: { avatars, upload } }: ExportSizeProps) {
  const cropper = use(CropperContext);

  // subscribe to zoom and finished edits so the reported size follows the crop
  useZoom();
  useCropperValue();

  const cropWidth = cropper?.getPixelCrop()?.width ?? upload.size;
  const width = Math.min(cropWidth, upload.size);

  // use the unrounded crop because zoom would multiply a rounding error
  const exactWidth = cropper?.getCropState()?.crop.width ?? upload.size;
  const widestCrop = Math.floor(exactWidth * (cropper?.getZoom() ?? 1) + 1e-6);
  const reachable = Math.min(widestCrop, upload.size);
  const format = upload.type === 'image/png' ? 'PNG' : 'JPG';

  // high-density screens need two pixels for each CSS pixel
  const largestAvatar = Math.max(
    ...Object.values(avatars).map(({ size, height }) =>
      Math.max(size, height ?? size)
    )
  );
  const isBelowMinimum = width < (upload.minimum ?? 0);
  const hasWarning = isBelowMinimum || width < largestAvatar * 2;

  const getNote = () => {
    if (isBelowMinimum) return `below ${upload.minimum} minimum`;
    if (hasWarning) return 'may look blurry';
    if (reachable > width) return `max ${reachable}`;
    if (width < upload.size) return `${upload.size} suggested`;

    return null;
  };

  const note = getNote();

  return (
    <p
      className={cn(
        'text-muted-foreground flex items-center justify-center gap-1.5 text-xs text-pretty',
        hasWarning && 'font-medium text-amber-700 dark:text-amber-400'
      )}
    >
      {hasWarning && <TriangleAlertIcon className="size-3.5 shrink-0" />}
      <span className="text-center">
        <span className="font-mono whitespace-nowrap">
          {width} × {width} px
        </span>{' '}
        · {format}
        {note && ` · ${note}`}
      </span>
    </p>
  );
}
