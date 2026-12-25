import { createFileRoute } from '@tanstack/react-router';

import { cropPage } from '@/features/crop/crop-intro';

export const Route = createFileRoute('/_studio/crop/square')(
  cropPage({
    path: '/crop/square',
    title: 'Square Image Cropper for 1:1 Photos',
    heading: 'Crop an image into a square',
    description:
      'Turn a portrait or landscape photo into a square without stretching it. Position your subject, choose a pixel size, and save a 1:1 image online.',
    tip: 'Drag your subject into the 1:1 frame. The size you choose applies to both sides.'
  })
);
