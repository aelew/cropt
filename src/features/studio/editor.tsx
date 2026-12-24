import { useRouter } from '@tanstack/react-router';
import * as Cropper from '@zriz/react/cropper';
import {
  ChevronDownIcon,
  CircleAlertIcon,
  CropIcon,
  ImageIcon,
  ImageUpIcon
} from 'lucide-react';
import { useEffect, useId, useState } from 'react';

import { Avatar } from '@/components/avatar';
import { CropMarks } from '@/components/crop-marks';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Spinner } from '@/components/ui/spinner';
import { cn } from '@/lib/utils';
import { CropControls } from './crop-controls';
import { ExportButton, ExportError, ExportPanel } from './export-panel';
import { PhotoPicker } from './photo-picker';
import { useStudio } from './studio-context';
import { usePlatformExport } from './use-platform-export';

const SAMPLE_PHOTO = '/sample-portrait.jpg';

/**
 * Sits beside the previews on wide screens. On phones it docks to the bottom
 * once there is a photo, so previews stay in view while cropping.
 */
export function Editor() {
  const panelId = useId();
  const router = useRouter();
  const { hasPhoto, isLoading, isDraggingFile, error } = useStudio();
  const [isOpen, setIsOpen] = useState(true);

  // The dock leaves room for the preview above it, but not the page intro.
  useEffect(() => {
    if (!hasPhoto) {
      return;
    }

    function showPreview() {
      if (window.matchMedia('(width < 48rem)').matches) {
        document.getElementById('previews')?.scrollIntoView();
      }
    }

    showPreview();

    return router.subscribe('onRendered', showPreview);
  }, [hasPhoto, router]);

  return (
    <section
      aria-label="Photo editor"
      data-dock-open={(hasPhoto && isOpen) || undefined}
      className={cn(
        'bg-card overflow-hidden rounded-xl border',
        // spacing lives here, so it goes away when the editor docks
        !hasPhoto && 'max-md:mb-8',
        hasPhoto &&
          'max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-30 max-md:rounded-b-none max-md:border-x-0 max-md:border-b-0 max-md:shadow-[0_-4px_16px_rgb(0_0_0/0.08)] dark:max-md:shadow-none'
      )}
    >
      {/* closing clips the panel instead of resizing it, so the crop area keeps its size */}
      <div
        id={panelId}
        className={cn(
          'grid grid-rows-[1fr]',
          hasPhoto && !isOpen && 'max-md:invisible max-md:grid-rows-[0fr]'
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="relative">
            <Cropper.Viewport
              wheel="zoom"
              className={cn(
                'cutting-mat relative w-full p-4 md:aspect-square',
                hasPhoto ? 'max-md:h-(--mat-height)' : 'max-md:h-60'
              )}
            >
              <Cropper.Image alt="" />
              <Cropper.Mask className={cn(!hasPhoto && 'invisible')} />
              <Cropper.Area aria-label="Crop area">
                <Cropper.Grid />
              </Cropper.Area>
              {!hasPhoto && <EmptyMat />}
            </Cropper.Viewport>
            {hasPhoto && (
              <PhotoPicker
                variant="secondary"
                size="sm"
                className="absolute top-3 right-3 max-md:h-11"
              >
                <ImageIcon
                  aria-hidden
                  strokeWidth={1.5}
                  className="md:hidden"
                />
                <span className="max-md:sr-only">Replace photo</span>
              </PhotoPicker>
            )}
            {isDraggingFile && (
              <div className="border-primary pointer-events-none absolute inset-0 grid place-items-center border-4">
                <Badge>Drop to use this photo</Badge>
              </div>
            )}
          </div>

          {error && (
            <div className="p-3 md:p-4">
              <Alert variant="destructive">
                <CircleAlertIcon />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            </div>
          )}

          {hasPhoto && (
            <div
              inert={isLoading}
              className="flex flex-col gap-4 px-4 pt-2 transition-opacity inert:opacity-40 max-md:gap-2 md:pt-3 md:pb-4"
            >
              <CropControls />
              <Separator className="max-md:hidden" />
              <ExportPanel />
            </div>
          )}
        </div>
      </div>

      {hasPhoto && (
        <DockBar
          panelId={panelId}
          isOpen={isOpen}
          onToggle={() => setIsOpen((open) => !open)}
        />
      )}
    </section>
  );
}

interface DockBarProps {
  panelId: string;
  isOpen: boolean;
  onToggle: () => void;
}

/** Keeps live avatar and export in reach on phones, whether or not the crop panel is open. */
function DockBar({ panelId, isOpen, onToggle }: DockBarProps) {
  const platformExport = usePlatformExport();

  return (
    <div className="px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      {platformExport.hasFailed && (
        <div className="pb-3">
          <ExportError />
        </div>
      )}
      <div className="flex items-center gap-3">
        <div className="max-[359px]:hidden">
          <Avatar size={44} />
        </div>
        <Button
          variant="outline"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="h-11 px-3"
        >
          {isOpen ? (
            <ChevronDownIcon data-icon="inline-start" />
          ) : (
            <CropIcon data-icon="inline-start" />
          )}
          {isOpen ? 'Hide' : 'Crop'}
        </Button>
        <ExportButton {...platformExport} className="h-11 min-w-0 flex-1" />
      </div>
    </div>
  );
}

function EmptyMat() {
  const { openPhoto, reportError, isLoading } = useStudio();

  async function openSample() {
    try {
      const response = await fetch(SAMPLE_PHOTO);

      if (!response.ok) {
        throw new Error(`Sample photo returned ${response.status}`);
      }

      const blob = await response.blob();

      openPhoto(new File([blob], 'sample.jpg', { type: blob.type }));
    } catch {
      reportError(
        'The sample photo did not download. Check your connection, or choose your own photo.'
      );
    }
  }

  return (
    <div className="absolute inset-0 grid place-items-center">
      <CropMarks />
      <div className="relative flex flex-col items-center gap-1 px-6 text-center">
        <p className="headline text-lg">Add your photo</p>
        <p className="text-muted-foreground mb-3 text-[13px] max-md:hidden">
          Drag and drop or paste anywhere
        </p>
        <PhotoPicker
          size="lg"
          disabled={isLoading}
          className="h-11 px-5 shadow-xs has-data-[icon=inline-start]:pl-4 max-md:mt-3 md:h-10"
        >
          {isLoading ? (
            <Spinner data-icon="inline-start" />
          ) : (
            <ImageUpIcon strokeWidth={1.5} data-icon="inline-start" />
          )}
          Choose photo
        </PhotoPicker>
        <Button
          variant="link"
          disabled={isLoading}
          onClick={() => void openSample()}
          className="text-mat-foreground h-11 text-[13px] font-normal"
        >
          <img
            src={SAMPLE_PHOTO}
            alt=""
            className="size-5 rounded-full object-cover"
          />{' '}
          Try a sample photo
        </Button>
      </div>
    </div>
  );
}
