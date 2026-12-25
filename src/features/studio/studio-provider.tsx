import { useCropperFrame } from '@zriz/react';
import type { Cropper as CropperApi } from '@zriz/react';
import * as Cropper from '@zriz/react/cropper';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { PropsWithChildren, RefObject } from 'react';

import type { Shape } from '@/features/crop/export-image';
import { hasRatio } from '@/features/crop/shapes';
import { platforms } from '@/platforms/specs';
import type { PreviewScheme } from '@/platforms/types';
import { CropPainter } from './crop-painter';
import { NOT_AN_IMAGE, photoErrorMessage, SAMPLE_FAILED } from './photo-errors';
import { preloadPhotoCode } from './preload-photo-code';
import { SAMPLE_PHOTO } from './sample-photo';
import { StudioContext } from './studio-context';
import type { StudioContextValue } from './studio-context';

const MAX_ZOOM = 8;

// limit preview size to reduce per-frame canvas work
const PREVIEW_EDGE = 2048;

export function StudioProvider({
  children,
  shape
}: PropsWithChildren<{ shape?: Shape }>) {
  const [ratio, setRatio] = useState<[number, number]>([4, 3]);
  const aspect =
    shape === 'freeform'
      ? 'free'
      : shape && hasRatio(shape)
        ? (ratio[0] || 1) / (ratio[1] || 1)
        : 1;
  const cropperRef = useRef<CropperApi>(null);
  const [painter] = useState(() => new CropPainter());

  const [photo, setPhoto] = useState<File | string | null>(null);
  const [hasPhoto, setHasPhoto] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewScheme, setPreviewScheme] = useState<PreviewScheme | null>(
    null
  );
  const [exportPlatformId, setExportPlatformId] = useState<string>(
    platforms[0].id
  );

  // open and export must work if the connection drops after the page loads
  useEffect(() => {
    if ('requestIdleCallback' in window) {
      const idle = requestIdleCallback(preloadPhotoCode);

      return () => cancelIdleCallback(idle);
    }

    const timer = setTimeout(preloadPhotoCode, 200);

    return () => clearTimeout(timer);
  }, []);

  const load = useCallback((source: File | string) => {
    setError(null);
    setIsLoading(true);
    setPhoto(source);
  }, []);

  const openPhoto = useCallback(
    (file: File) => {
      // let Zriz check files without a MIME type because some systems omit it for HEIC
      if (file.type && !file.type.startsWith('image/')) {
        setError(NOT_AN_IMAGE);

        return;
      }

      load(file);
    },
    [load]
  );

  const openSamplePhoto = useCallback(() => load(SAMPLE_PHOTO), [load]);

  const studio = useMemo<StudioContextValue>(
    () => ({
      ratio,
      setRatio,
      painter,
      hasPhoto,
      isLoading,
      error,
      openPhoto,
      openSamplePhoto,
      previewScheme,
      setPreviewScheme,
      exportPlatformId,
      setExportPlatformId
    }),
    [
      ratio,
      painter,
      hasPhoto,
      isLoading,
      error,
      openPhoto,
      openSamplePhoto,
      previewScheme,
      exportPlatformId
    ]
  );

  return (
    <Cropper.Root
      src={photo}
      shape={shape ? 'rect' : 'circle'}
      aspect={aspect}
      maxZoom={MAX_ZOOM}
      previewEdge={PREVIEW_EDGE}
      actionsRef={cropperRef}
      onLoad={() => {
        const cropper = cropperRef.current;

        if (cropper) {
          // reset the crop because Zriz would apply the last photo's crop to the new photo
          cropper.reset({ emit: false });
          if (!shape) painter.paint(cropper);
        }

        setHasPhoto(true);
        setIsLoading(false);
      }}
      onError={({ code }) => {
        if (photo === SAMPLE_PHOTO) {
          setError(SAMPLE_FAILED);

          // Zriz loads a URL only when it changes, so clear it for the next try
          setPhoto(null);
        } else {
          setError(photoErrorMessage(code));
        }

        setIsLoading(false);
      }}
    >
      {!shape && <PaintOnFrame painter={painter} cropperRef={cropperRef} />}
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

  return null;
}
