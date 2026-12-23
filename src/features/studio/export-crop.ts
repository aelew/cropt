import type { Cropper } from '@zriz/core';
import { exportCrop } from '@zriz/core/dom';

import type { PlatformSpec } from '@/platforms/types';

const JPEG_QUALITY = 0.92;

/** Cuts the crop from the original file and saves it as the square a platform expects. */
export async function downloadForPlatform(
  cropper: Cropper,
  { id, upload }: PlatformSpec
) {
  const { blob, type, width, height } = await exportCrop(cropper, {
    type: upload.type,
    quality: JPEG_QUALITY,
    maxSize: { width: upload.size, height: upload.size },

    // platforms apply their own circle, so uploaded file must stay square
    shape: 'rect'
  });

  const extension = type === 'image/jpeg' ? 'jpg' : type.replace('image/', '');
  const link = document.createElement('a');

  link.href = URL.createObjectURL(blob);
  link.download = `cropt-${id}-${width}x${height}.${extension}`;
  link.click();

  // browser reads URL after click returns
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
