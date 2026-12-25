import { createFileRoute } from '@tanstack/react-router';

import { cropPage } from '@/features/crop/crop-intro';

export const Route = createFileRoute('/_studio/crop/freeform')(
  cropPage({
    path: '/crop/freeform',
    title: 'Freeform Image Cropper with Adjustable Edges',
    heading: 'Freeform image cropper',
    description:
      'Trim an image without a fixed aspect ratio. Drag the edges or corners to remove unwanted borders, then save your crop as a PNG, JPG, or WebP.',
    tip: 'Drag an edge to trim one side, or move a corner to adjust width and height together.'
  })
);
