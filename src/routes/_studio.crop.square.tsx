import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_studio/crop/square')({
  component: () => (
    <h1 className="headline py-6 text-3xl">Square image cropper</h1>
  )
});
