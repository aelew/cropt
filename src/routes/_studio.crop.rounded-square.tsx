import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_studio/crop/rounded-square')({
  component: () => (
    <h1 className="headline py-6 text-3xl">Rounded square image cropper</h1>
  )
});
