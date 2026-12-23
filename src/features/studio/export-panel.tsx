import { CropperContext, useCropperValue, useZoom } from '@zriz/react';
import { CircleAlertIcon, DownloadIcon } from 'lucide-react';
import { use, useId } from 'react';

import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Field, FieldLabel } from '@/components/ui/field';
import {
  NativeSelect,
  NativeSelectOption
} from '@/components/ui/native-select';
import { Spinner } from '@/components/ui/spinner';
import { cn } from '@/lib/utils';
import { platforms } from '@/platforms/specs';
import type { PlatformSpec } from '@/platforms/types';
import { useStudio } from './studio-context';
import { usePlatformExport } from './use-platform-export';

type PlatformExport = ReturnType<typeof usePlatformExport>;

export function ExportPanel() {
  const selectId = useId();
  const platformExport = usePlatformExport();
  const { exportPlatformId, setExportPlatformId } = useStudio();

  return (
    <div className="flex gap-3 max-md:items-center max-md:justify-center md:flex-col">
      {!platformExport.isPlatformRoute && (
        <Field
          orientation="horizontal"
          className="max-md:w-auto max-md:shrink-0"
        >
          <FieldLabel htmlFor={selectId} className="max-md:sr-only">
            Platform
          </FieldLabel>
          <NativeSelect
            id={selectId}
            className="max-md:[&_select]:h-11"
            value={exportPlatformId}
            onChange={(event) => setExportPlatformId(event.target.value)}
          >
            {platforms.map(({ id, name }) => (
              <NativeSelectOption key={id} value={id}>
                {name}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>
      )}

      {/* phones export from the dock bar */}
      <ExportButton {...platformExport} className="h-11 w-full max-md:hidden" />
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
  className?: string;
}

export function ExportButton({
  platform,
  isExporting,
  exportPhoto,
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
      <span className="truncate">Export for {platform.name}</span>
    </Button>
  );
}

export function ExportError() {
  return (
    <Alert variant="destructive">
      <CircleAlertIcon />
      <AlertDescription>
        The export did not finish. Reload the page and try again, or use a
        smaller photo.
      </AlertDescription>
    </Alert>
  );
}

interface ExportSizeProps {
  spec: PlatformSpec;
}

/** States the size the file will really have, since exports never scale up. */
function ExportSize({ spec: { name, upload } }: ExportSizeProps) {
  const cropper = use(CropperContext);
  const zoom = useZoom();

  // renders again after each finished edit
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
