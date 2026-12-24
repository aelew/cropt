import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/_studio/x')({
  beforeLoad: () => {
    throw redirect({ to: '/twitter', statusCode: 301, replace: true });
  }
});
