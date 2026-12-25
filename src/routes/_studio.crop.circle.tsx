import { createFileRoute } from '@tanstack/react-router';

import { cropPage } from '@/features/crop/crop-intro';

export const Route = createFileRoute('/_studio/crop/circle')(
  cropPage({
    path: '/crop/circle',
    title: 'Circle Image Cropper with Transparent Background',
    heading: 'Crop an image into a circle',
    description:
      'Make a round photo for an avatar, badge, or logo. Adjust the crop and save a transparent PNG or WebP, or choose a solid background for a JPG.',
    tip: 'Keep the background transparent and download a PNG or WebP to leave the corners clear.'
  })
);
