import { createFileRoute } from '@tanstack/react-router';

import { cropPage } from '@/features/crop/crop-intro';

export const Route = createFileRoute('/_studio/crop/oval')(
  cropPage({
    path: '/crop/oval',
    title: 'Oval Image Cropper with Transparent Background',
    heading: 'Crop an image into an oval',
    description:
      'Create a wide or tall oval photo with a preset or custom aspect ratio. Download your oval as a transparent PNG or WebP for a design or portrait.',
    tip: 'Try 4:5 for a portrait or 3:2 for a wide oval. Choose PNG or WebP to keep the corners transparent.'
  })
);
