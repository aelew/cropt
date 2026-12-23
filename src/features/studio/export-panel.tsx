import { CropperContext, useCropperValue, useZoom } from '@zriz/react';
import { CircleAlertIcon, DownloadIcon } from 'lucide-react';
import { use, useId } from 'react';

import { Avatar } from '@/components/avatar';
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
    <div className="flex flex-col gap-3">
      {!platformExport.isPlatformRoute && (
        <Field orientation="horizontal">
          <FieldLabel htmlFor={selectId}>Export for</FieldLabel>
          <NativeSelect
            id={selectId}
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

      {/* phones export from bottom bar */}
      <ExportButton {...platformExport} className="w-full max-md:hidden" />
      <ExportSize spec={platformExport.platform} />
      {platformExport.hasFailed && <ExportError />}
    </div>
  );
}

/** Keeps live avatars and export in reach while a phone shows the editor or previews. */
export function MobileExportBar() {
  const { hasPhoto } = useStudio();
  const platformExport = usePlatformExport();

  if (!hasPhoto) {
    return null;
  }

  return (
    <div className="bg-background/90 fixed inset-x-0 bottom-0 z-20 border-t px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      {platformExport.hasFailed && (
        <div className="pb-3">
          <ExportError />
        </div>
      )}
      <div className="flex items-center gap-3">
        <Avatar size={48} />
        <Avatar size={32} />
        <div className="max-[359px]:hidden">
          <Avatar size={24} />
        </div>
        <ExportButton {...platformExport} className="ml-auto h-11" />
      </div>
    </div>
  );
}

interface ExportButtonProps extends PlatformExport {
  className?: string;
}

function ExportButton({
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
        <DownloadIcon data-icon="inline-start" />
      )}
      Export for {platform.name}
    </Button>
  );
}

function ExportError() {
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
    <p className="text-muted-foreground text-center text-sm text-balance tabular-nums">
      {width} × {width} {format}
      {reachable > width && `, zoom out for up to ${reachable}`}
      {reachable === width &&
        width < upload.size &&
        `, below the ${upload.size} suggested for ${name}`}
    </p>
  );
}
