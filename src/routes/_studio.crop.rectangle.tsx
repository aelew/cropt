import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_studio/crop/rectangle')({
  component: () => (
    <h1 className="headline py-6 text-3xl">Rectangle image cropper</h1>
  )
});
