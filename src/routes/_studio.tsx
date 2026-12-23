import { createFileRoute, Outlet } from '@tanstack/react-router';

import { Header } from '@/components/header';
import { Editor } from '@/features/studio/editor';
import { StudioProvider } from '@/features/studio/studio-provider';

export const Route = createFileRoute('/_studio')({
  component: StudioLayout
});

function StudioLayout() {
  return (
    <StudioProvider>
      <Header />
      <main className="mx-auto grid max-w-7xl gap-8 px-4 pt-6 pb-20 sm:px-6 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-12">
        <div className="lg:sticky lg:top-6 lg:self-start">
          <Editor />
        </div>
        <div className="min-w-0">
          <Outlet />
        </div>
      </main>
    </StudioProvider>
  );
}
