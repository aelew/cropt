import type { Cropper } from '@zriz/core';

import type { PlatformSpec } from '@/platforms/types';
import { exportPhoto } from './export-photo';

const JPEG_QUALITY = 0.92;

export async function downloadForPlatform(
  cropper: Cropper,
  { id, upload }: PlatformSpec
) {
  const result = await exportPhoto(cropper, {
    type: upload.type,
    quality: JPEG_QUALITY,
    maxSize: { width: upload.size, height: upload.size },

    // export a square so each platform can apply its own mask
    shape: 'rect'
  });

  downloadImage(id, result);
}

interface Download {
  blob: Blob;
  width: number;
  height: number;
}

export function downloadImage(id: string, { blob, width, height }: Download) {
  const { type } = blob;
  const extension = type === 'image/jpeg' ? 'jpg' : type.replace('image/', '');
  const link = document.createElement('a');

  link.href = URL.createObjectURL(blob);
  link.download = `cropt-${id}-${width}x${height}.${extension}`;
  link.click();

  // defer revocation because the browser reads the URL after click returns
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
