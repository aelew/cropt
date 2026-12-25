import type { Cropper } from '@zriz/core';
import { exportImage, imageOf } from '@zriz/core/dom';
import type { ExportOptions, LoadedImage } from '@zriz/core/dom';

export async function exportPhoto(cropper: Cropper, options: ExportOptions) {
  const image = imageOf(cropper);
  if (!image) throw new Error('No photo available');

  const source = canUsePreview(cropper, image, options)
    ? { ...image, source: image.preview }
    : image;

  return exportImage(cropper, source, options);
}

function canUsePreview(
  cropper: Cropper,
  { width, height, preview }: LoadedImage,
  { maxSize }: ExportOptions
) {
  if (preview.width === width && preview.height === height) return true;

  // uneven reductions blur fine detail
  if (width % preview.width !== 0 || height % preview.height !== 0) {
    return false;
  }

  const crop = cropper.getPixelCrop();
  if (!crop || !maxSize) return false;

  const exportScale = Math.min(
    maxSize.width / crop.width,
    maxSize.height / crop.height
  );

  // at equal scale, Zriz would shrink the original by a different route
  return exportScale < preview.width / width;
}
