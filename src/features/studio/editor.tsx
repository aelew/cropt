import { useMediaQuery } from '@base-ui/react/unstable-use-media-query';
import { useRouter } from '@tanstack/react-router';
import * as Cropper from '@zriz/react/cropper';
import {
  ChevronDownIcon,
  CropIcon,
  ImageIcon,
  ImageUpIcon,
  ShieldCheckIcon
} from 'lucide-react';
import { useEffect, useState } from 'react';

import { Avatar } from '@/components/avatar';
import { CropMarks } from '@/components/crop-marks';
import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger
} from '@/components/ui/drawer';
import { Separator } from '@/components/ui/separator';
import { Spinner } from '@/components/ui/spinner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { PHONE_QUERY } from '@/lib/media';
import { cn } from '@/lib/utils';
import { avatarBacking } from '@/platforms/avatar-backing';
import { useRoutePlatform } from '@/platforms/use-route-platform';
import { CropControls } from './crop-controls';
import { ErrorAlert } from './error-alert';
import { ExportButton, ExportError, ExportPanel } from './export-panel';
import { PhotoPicker } from './photo-picker';
import { useStudio } from './studio-context';
import { UploadGuide } from './upload-guide';
import { usePlatformExport } from './use-platform-export';
import type { PlatformExport } from './use-platform-export';
import { WithTooltip } from './with-tooltip';

const SAMPLE_PHOTO = '/sample-portrait.jpg';

export function Editor() {
  const isMobile = useMediaQuery(PHONE_QUERY, {});
  const { hasPhoto } = useStudio();

  if (hasPhoto && isMobile) {
    return <MobileEditor />;
  }

  return (
    <section
      aria-label="Photo editor"
      className="bg-card overflow-hidden rounded-xl border max-md:mb-8"
    >
      <EditorPanel />
    </section>
  );
}

function MobileEditor() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(true);
  const platformExport = usePlatformExport();

  useEffect(() => {
    function showPreview() {
      document.getElementById('previews')?.scrollIntoView();
    }

    showPreview();

    // the router restores the scroll position after back and forward
    let isHistoryMove = false;

    const stopHistory = router.history.subscribe(({ action }) => {
      isHistoryMove = action.type !== 'PUSH' && action.type !== 'REPLACE';
    });

    const stopRendered = router.subscribe('onRendered', () => {
      if (!isHistoryMove) {
        showPreview();
      }
    });

    return () => {
      stopHistory();
      stopRendered();
    };
  }, [router]);

  return (
    <Drawer
      open={isOpen}
      onOpenChange={setIsOpen}
      modal={false}
      disablePointerDismissal
      showSwipeHandle
    >
      <div
        data-dock-open={isOpen || undefined}
        hidden={isOpen}
        className="bg-card fixed inset-x-0 bottom-0 z-30 rounded-t-xl border-t"
      >
        <DockBar platformExport={platformExport} isOpen={false} />
      </div>
      <DrawerContent
        className="photo-editor"
        initialFocus={(openType) => openType === 'keyboard'}
      >
        <DrawerTitle className="sr-only">Photo editor</DrawerTitle>
        <div
          data-base-ui-swipe-ignore=""
          className="overflow-y-auto overscroll-contain"
        >
          <EditorPanel />
        </div>
        <DockBar platformExport={platformExport} isOpen />
      </DrawerContent>
    </Drawer>
  );
}

function EditorPanel() {
  const { hasPhoto, isLoading, error } = useStudio();
  const routePlatform = useRoutePlatform();

  return (
    <TooltipProvider delay={400}>
      <div className="relative">
        <Cropper.Viewport
          wheel="zoom"
          rotateGesture={false}
          className={cn(
            'relative w-full p-4 md:aspect-square',
            hasPhoto
              ? 'bg-neutral-900 max-md:h-(--mat-height) md:max-h-(--mat-height)'
              : 'cutting-mat max-md:h-60'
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
          <WithTooltip label="Replace photo">
            <PhotoPicker
              variant="secondary"
              size="icon"
              className="absolute top-2 right-2 max-md:top-3 max-md:right-3 max-md:size-11"
            >
              <ImageIcon aria-hidden strokeWidth={1.5} />
            </PhotoPicker>
          </WithTooltip>
        )}
      </div>

      {error && (
        <div className="p-3 md:p-4">
          <ErrorAlert>{error}</ErrorAlert>
        </div>
      )}

      {!hasPhoto && (
        <div className="flex flex-col gap-1.5 border-t px-4 py-3">
          <DeviceNote />
          {routePlatform && <UploadGuide spec={routePlatform} />}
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
    </TooltipProvider>
  );
}

function DeviceNote() {
  return (
    <p className="flex items-center justify-center gap-1 text-xs text-green-700 dark:text-green-500">
      <ShieldCheckIcon strokeWidth={1.5} aria-hidden className="size-4" />
      Photos processed on-device
    </p>
  );
}

interface DockBarProps {
  platformExport: PlatformExport;
  isOpen: boolean;
}

function DockBar({ platformExport, isOpen }: DockBarProps) {
  const Toggle = isOpen ? DrawerClose : DrawerTrigger;

  return (
    <div className="shrink-0 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      {platformExport.hasFailed && (
        <div className="pb-3">
          <ExportError />
        </div>
      )}
      <div className="flex items-center gap-3">
        <div
          className="max-[359px]:hidden"
          style={avatarBacking(platformExport.platform)}
        >
          <Avatar size={44} />
        </div>
        <Toggle render={<Button variant="outline" className="h-11 px-3" />}>
          {isOpen ? (
            <ChevronDownIcon data-icon="inline-start" />
          ) : (
            <CropIcon data-icon="inline-start" />
          )}
          {isOpen ? 'Hide' : 'Crop'}
        </Toggle>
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
        <p className="headline-sm text-lg">Add your photo</p>
        <p className="text-mat-foreground/70 mb-3 text-[13px] max-md:hidden">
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
            draggable={false}
            className="size-5 rounded-full object-cover object-left"
          />{' '}
          Try a sample photo
        </Button>
      </div>
    </div>
  );
}
