import { createFileRoute } from '@tanstack/react-router';

import { CropPage } from '@/features/crop/crop-page';

export const Route = createFileRoute('/_studio/crop')({
  component: CropPage
});
