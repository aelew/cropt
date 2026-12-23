import * as Cropper from '@zriz/react/cropper';
import { CircleAlertIcon, ImageUpIcon } from 'lucide-react';

import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle
} from '@/components/ui/empty';
import { Separator } from '@/components/ui/separator';
import { Spinner } from '@/components/ui/spinner';
import { cn } from '@/lib/utils';
import { CropControls } from './crop-controls';
import { ExportPanel } from './export-panel';
import { PhotoPicker } from './photo-picker';
import { useStudio } from './studio-context';

const SAMPLE_PHOTO = '/sample-portrait.jpg';

export function Editor() {
  const { hasPhoto, isLoading, isDraggingFile, error } = useStudio();

  // phones hide controls until there is a photo to edit
  const isBare = !hasPhoto && !error;

  return (
    <section aria-label="Photo editor">
      <Card size="sm" className={cn('pt-0', isBare && 'max-md:pb-0')}>
        {/* dark well in both themes, so photo edges stay visible */}
        <Cropper.Viewport
          wheel="zoom"
          data-dropping={isDraggingFile || undefined}
          className="dark bg-background text-foreground data-dropping:outline-ring relative aspect-[4/3] max-h-[46svh] w-full p-4 outline-4 -outline-offset-4 outline-transparent transition-[outline-color] md:aspect-square"
        >
          <Cropper.Image alt="" />
          <Cropper.Mask />
          <Cropper.Area aria-label="Crop area">
            <Cropper.Grid />
          </Cropper.Area>
          {!hasPhoto && <EmptyFrame />}
          {isDraggingFile && (
            <Badge className="pointer-events-none absolute inset-x-0 bottom-6 mx-auto">
              Drop to use this photo
            </Badge>
          )}
        </Cropper.Viewport>

        <CardContent className={cn('gap-4', isBare && 'max-md:hidden')}>
          {error && (
            <Alert variant="destructive">
              <CircleAlertIcon />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          <div
            inert={!hasPhoto || isLoading}
            className="flex flex-col gap-4 transition-opacity inert:opacity-40 max-md:inert:hidden"
          >
            <CropControls />
            <Separator />
            <ExportPanel />
          </div>
          {hasPhoto && (
            <PhotoPicker variant="outline" size="lg" className="max-md:h-11">
              Replace photo
            </PhotoPicker>
          )}
        </CardContent>
      </Card>
    </section>
  );
}

function EmptyFrame() {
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
    <Empty className="absolute inset-0 p-6">
      <EmptyHeader>
        <EmptyTitle>Add your photo</EmptyTitle>
        <EmptyDescription>
          <span className="max-md:hidden">
            Drop it anywhere on this page, or paste it.{' '}
          </span>
          It never leaves your device.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent className="gap-2">
        <PhotoPicker
          size="lg"
          disabled={isLoading}
          className="px-4 max-md:h-11"
        >
          {isLoading ? (
            <Spinner data-icon="inline-start" />
          ) : (
            <ImageUpIcon data-icon="inline-start" />
          )}
          Choose photo
        </PhotoPicker>
        <Button
          variant="link"
          disabled={isLoading}
          onClick={() => void openSample()}
          className="text-foreground max-md:h-11"
        >
          Try a sample photo
        </Button>
      </EmptyContent>
    </Empty>
  );
}
