import type { Cropper } from '@zriz/core';

import { downloadImage } from '@/features/studio/export-crop';
import { exportPhoto } from '@/features/studio/export-photo';

export type Shape =
  'circle' | 'square' | 'rounded-square' | 'rectangle' | 'oval' | 'freeform';

export const formats = {
  PNG: 'image/png',
  JPG: 'image/jpeg',
  WebP: 'image/webp'
} as const;

interface ImageSettings {
  shape: Shape;
  radius: number;
  background: string | null;
  format: keyof typeof formats;
  quality: number;
  edge: number | null;
}

export function cornerRadius(shape: Shape, radius: number) {
  if (shape === 'circle' || shape === 'oval') return 50;

  return shape === 'rounded-square' ? radius : 0;
}

export function outputSize(width: number, height: number, edge: number | null) {
  const scale = edge ? Math.min(1, edge / Math.max(width, height)) : 1;

  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale))
  };
}

export async function downloadCrop(cropper: Cropper, settings: ImageSettings) {
  const crop = cropper.getPixelCrop();
  if (!crop) throw new Error('No crop available');

  const { shape, radius, background, format, quality, edge } = settings;
  const size = outputSize(crop.width, crop.height, edge);
  const type = formats[format];
  const rounding = cornerRadius(shape, radius);
  const result = await exportPhoto(cropper, {
    shape: 'rect',
    type: 'image/png',
    // leave room for Zriz to round both dimensions down to whole pixels
    maxSize: { width: size.width + 1, height: size.height + 1 }
  });

  const width = Math.min(size.width, result.width);
  const height = Math.min(size.height, result.height);

  if (
    !background &&
    !rounding &&
    type === 'image/png' &&
    width === result.width &&
    height === result.height
  ) {
    downloadImage(shape, result);
    return;
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas unavailable');

  if (background || format === 'JPG') {
    context.fillStyle = background ?? '#ffffff';
    context.fillRect(0, 0, width, height);
  }

  if (rounding) {
    context.roundRect(0, 0, width, height, {
      x: (width * rounding) / 100,
      y: (height * rounding) / 100
    });
    context.clip();
  }

  const bitmap = await createImageBitmap(result.blob);
  try {
    context.drawImage(bitmap, 0, 0, width, height);
  } finally {
    bitmap.close();
  }

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, type, quality / 100)
  );

  if (!blob || blob.type !== type) throw new Error('Unsupported output format');

  downloadImage(shape, { blob, width, height });
}
