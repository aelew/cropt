import { createFileRoute } from '@tanstack/react-router';

import { cropPage } from '@/features/crop/crop-intro';

export const Route = createFileRoute('/_studio/crop/rounded-square')(
  cropPage({
    path: '/crop/rounded-square',
    title: 'Rounded Square Image Cropper',
    heading: 'Round the corners of a square image',
    description:
      'Crop a square icon or photo and adjust its corner radius. Save rounded corners on a transparent background as a PNG or WebP, or pick a background color.',
    tip: 'Adjust the corner radius from 0% for sharp corners to 50% for a full circle.'
  })
);
