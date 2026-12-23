import { useCropperFrame } from '@zriz/react';
import type { Cropper as CropperApi } from '@zriz/react';
import * as Cropper from '@zriz/react/cropper';
import { useCallback, useMemo, useRef, useState } from 'react';
import type { PropsWithChildren } from 'react';

import { platforms } from '@/platforms/specs';
import { CropPainter } from './crop-painter';
import { NOT_AN_IMAGE, photoErrorMessage } from './photo-errors';
import { StudioContext } from './studio-context';
import type { PreviewScheme, StudioContextValue } from './studio-context';
import { usePhotoIntake } from './use-photo-intake';

const MAX_ZOOM = 8;

// caps per-frame drawing cost, while exports still read the original file
const PREVIEW_EDGE = 2048;

/**
 * Owns the photo and its crop. It stays mounted across platform routes, so
 * both survive navigation.
 */
export function StudioProvider({ children }: PropsWithChildren) {
  const cropperRef = useRef<CropperApi>(null);
  const [painter] = useState(() => new CropPainter());

  const [photo, setPhoto] = useState<File | null>(null);
  const [hasPhoto, setHasPhoto] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewScheme, setPreviewScheme] = useState<PreviewScheme>('light');
  const [exportPlatformId, setExportPlatformId] = useState<string>(
    platforms[0].id
  );

  const openPhoto = useCallback((file: File) => {
    // some systems leave type empty for formats such as HEIC, so zriz decides those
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

        // zriz carries crop over to next photo, but framing is specific to one photo
        cropper?.reset({ emit: false });

        if (cropper) {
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
  cropperRef: React.RefObject<CropperApi | null>;
}

function PaintOnFrame({ painter, cropperRef }: PaintOnFrameProps) {
  useCropperFrame(() => {
    if (cropperRef.current) {
      painter.paint(cropperRef.current);
    }
  });

  return null;
}
