import { useMediaQuery } from '@base-ui/react/unstable-use-media-query';
import { useRouter } from '@tanstack/react-router';
import * as Cropper from '@zriz/react/cropper';
import { cn } from 'cn';
import { ChevronDownIcon, CropIcon, PencilIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

import { Avatar } from '@/components/avatar';
import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger
} from '@/components/ui/drawer';
import { Separator } from '@/components/ui/separator';
import { TooltipProvider } from '@/components/ui/tooltip';
import { PHONE_QUERY } from '@/lib/media';
import { avatarBacking } from '@/platforms/avatar-backing';
import { useRoutePlatform } from '@/platforms/use-route-platform';
import { CropControls } from './crop-controls';
import { DeviceNote } from './device-note';
import { EmptyMat } from './empty-mat';
import { ErrorAlert } from './error-alert';
import { ExportButton, ExportError, ExportPanel } from './export-panel';
import { useStudio } from './studio-context';
import { UploadGuide } from './upload-guide';
import { usePlatformExport } from './use-platform-export';
import type { PlatformExport } from './use-platform-export';

export function Editor() {
  const routePlatform = useRoutePlatform();
  const isMobile = useMediaQuery(PHONE_QUERY, {});
  const { hasPhoto, isLoading } = useStudio();

  // photo picked in Cropper is already present when this mounts
  const [startsClosed] = useState(hasPhoto || isLoading);

  return (
    <>
      {hasPhoto && isMobile ? (
        <MobileEditor defaultOpen={!startsClosed} />
      ) : (
        <section
          aria-label="Photo editor"
          className="bg-card overflow-hidden rounded-2xl border shadow-sm max-md:last:mb-8"
        >
          <EditorPanel />
        </section>
      )}
      {routePlatform && (
        <p className="mt-3 flex items-center justify-center gap-1.5 rounded-lg border border-purple-500/10 bg-[#f6efff] px-3 py-2 text-xs text-[#8050ad] max-md:mb-8 dark:border-purple-400/20 dark:bg-[#1e1629] dark:text-[#b386df]">
          <PencilIcon
            className="size-3.5 shrink-0"
            strokeWidth={1.5}
            aria-hidden
          />
          <span>
            <span className="pointer-coarse:hidden">Click</span>
            <span className="hidden pointer-coarse:inline">Tap</span> text in
            the preview to edit it.
          </span>
        </p>
      )}
    </>
  );
}

interface MobileEditorProps {
  defaultOpen: boolean;
}

function MobileEditor({ defaultOpen }: MobileEditorProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(defaultOpen);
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

    const stopRendered = router.subscribe('onRendered', ({ toLocation }) => {
      if (!isHistoryMove && toLocation.pathname !== '/') {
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
        className="photo-editor [&_[data-slot=drawer-swipe-handle]]:after:bg-foreground/20 shadow-[0_-4px_24px_#0001] [&_[data-slot=drawer-swipe-handle]]:h-5 [&_[data-slot=drawer-swipe-handle]]:items-center [&_[data-slot=drawer-swipe-handle]]:after:h-1 [&_[data-slot=drawer-swipe-handle]]:after:w-10"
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
      <Cropper.Viewport
        wheel="zoom"
        rotateGesture={false}
        className={cn(
          'cutting-mat relative p-4 md:aspect-square',
          hasPhoto
            ? 'mx-2 mt-2 rounded-xl max-md:mx-3 max-md:mt-0 max-md:h-(--mat-height) md:max-h-(--mat-height) md:w-[calc(100%-1rem)]'
            : 'w-full cursor-default! touch-auto! max-md:h-64'
        )}
      >
        <Cropper.Image alt="" />
        <Cropper.Mask className={cn(!hasPhoto && 'invisible')} />
        <Cropper.Area
          aria-label="Crop area"
          className="data-visible:shadow-md data-visible:ring-1 data-visible:ring-blue-500/60"
        >
          <Cropper.Grid />
        </Cropper.Area>
        {!hasPhoto && <EmptyMat />}
      </Cropper.Viewport>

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
          className="flex flex-col gap-3 px-4 pt-2 transition-opacity inert:opacity-40 max-md:gap-2 md:pb-4"
        >
          <CropControls />
          <Separator className="max-md:hidden" />
          <ExportPanel />
        </div>
      )}
    </TooltipProvider>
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
        <ExportButton {...platformExport} className="h-11 min-w-0 flex-1" />
        <Toggle render={<Button variant="outline" className="h-11 px-3" />}>
          {isOpen ? (
            <ChevronDownIcon data-icon="inline-start" />
          ) : (
            <CropIcon data-icon="inline-start" />
          )}
          {isOpen ? 'Hide' : 'Crop'}
        </Toggle>
      </div>
    </div>
  );
}
