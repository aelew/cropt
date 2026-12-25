import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_studio/crop/oval')({
  component: () => (
    <h1 className="headline py-6 text-3xl">Oval image cropper</h1>
  )
});
