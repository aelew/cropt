import { createFileRoute } from '@tanstack/react-router';

import { cropPage } from '@/features/crop/crop-intro';

export const Route = createFileRoute('/_studio/crop/rectangle')(
  cropPage({
    path: '/crop/rectangle',
    title: 'Rectangle Image Cropper for Custom Aspect Ratios',
    heading: 'Crop an image to an aspect ratio',
    description:
      'Crop a photo to 16:9, 4:3, 3:2, 4:5, or a custom width and height ratio. Switch between landscape and portrait and export a PNG, JPG, or WebP.',
    tip: 'Choose a ratio or enter your own. Swap width and height to switch between landscape and portrait.'
  })
);
