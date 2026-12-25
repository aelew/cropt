import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_studio/crop/circle')({
  component: () => (
    <h1 className="headline py-6 text-3xl">Circle image cropper</h1>
  )
});
