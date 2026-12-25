import { createFileRoute } from '@tanstack/react-router';

import { cropPage } from '@/features/crop/crop-intro';

export const Route = createFileRoute('/_studio/crop/')(
  cropPage({
    path: '/crop',
    title: 'Free Online Image Cropper',
    heading: 'Image cropper',
    description:
      'Crop images into circles, squares, ovals, or custom rectangles. Resize and download a PNG, JPG, or WebP for free in your browser without uploading your photo.',
    tip: 'Choose a shape, drag your photo into place, and set the download size.'
  })
);
