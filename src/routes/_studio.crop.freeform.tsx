import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_studio/crop/freeform')({
  component: () => (
    <h1 className="headline py-6 text-3xl">Freeform image cropper</h1>
  )
});
