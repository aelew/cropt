import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/_studio/preview/x')({
  beforeLoad: () => {
    throw redirect({ to: '/preview/twitter', statusCode: 301 });
  }
});
