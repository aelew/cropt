import { useCropperFrame } from '@zriz/react';
import type { Cropper as CropperApi } from '@zriz/react';
import * as Cropper from '@zriz/react/cropper';
import { useCallback, useMemo, useRef, useState } from 'react';
import type { PropsWithChildren, RefObject } from 'react';

import { platforms } from '@/platforms/specs';
import type { PreviewScheme } from '@/platforms/types';
import { CropPainter } from './crop-painter';
import { NOT_AN_IMAGE, photoErrorMessage } from './photo-errors';
import { StudioContext } from './studio-context';
import type { StudioContextValue } from './studio-context';
import { usePhotoIntake } from './use-photo-intake';

const MAX_ZOOM = 8;

// limit preview size to reduce per-frame canvas work
const PREVIEW_EDGE = 2048;

// keep the provider mounted across platform routes to preserve the photo and crop
export function StudioProvider({ children }: PropsWithChildren) {
  const cropperRef = useRef<CropperApi>(null);
  const [painter] = useState(() => new CropPainter());

  const [photo, setPhoto] = useState<File | null>(null);
  const [hasPhoto, setHasPhoto] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewScheme, setPreviewScheme] = useState<PreviewScheme | null>(
    null
  );
  const [exportPlatformId, setExportPlatformId] = useState<string>(
    platforms[0].id
  );

  const openPhoto = useCallback((file: File) => {
    // let Zriz check files without a MIME type because some systems omit it for HEIC
    if (file.type && !file.type.startsWith('image/')) {
      setError(NOT_AN_IMAGE);

      return;
    }

    setError(null);
    setIsLoading(true);
    setPhoto(file);
  }, []);

  const isDraggingFile = usePhotoIntake(openPhoto);

  const studio = useMemo<StudioContextValue>(
    () => ({
      painter,
      hasPhoto,
      isLoading,
      isDraggingFile,
      error,
      openPhoto,
      reportError: setError,
      previewScheme,
      setPreviewScheme,
      exportPlatformId,
      setExportPlatformId
    }),
    [
      painter,
      hasPhoto,
      isLoading,
      isDraggingFile,
      error,
      openPhoto,
      previewScheme,
      exportPlatformId
    ]
  );

  return (
    <Cropper.Root
      src={photo}
      shape="circle"
      maxZoom={MAX_ZOOM}
      previewEdge={PREVIEW_EDGE}
      actionsRef={cropperRef}
      onLoad={() => {
        const cropper = cropperRef.current;

        if (cropper) {
          // reset the crop because Zriz would apply the last photo's crop to the new photo
          cropper.reset({ emit: false });
          painter.paint(cropper);
        }

        setHasPhoto(true);
        setIsLoading(false);
      }}
      onError={({ code }) => {
        setError(photoErrorMessage(code));
        setIsLoading(false);
      }}
    >
      <PaintOnFrame painter={painter} cropperRef={cropperRef} />
      <StudioContext value={studio}>{children}</StudioContext>
    </Cropper.Root>
  );
}

interface PaintOnFrameProps {
  painter: CropPainter;
  cropperRef: RefObject<CropperApi | null>;
}

function PaintOnFrame({ painter, cropperRef }: PaintOnFrameProps) {
  useCropperFrame(() => {
    if (cropperRef.current) {
      painter.paint(cropperRef.current);
    }
  });

  // null means this frame subscription has no UI
  return null;
}
