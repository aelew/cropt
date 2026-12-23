import { createFileRoute, Outlet } from '@tanstack/react-router';

import { Header } from '@/components/header';
import { Editor } from '@/features/studio/editor';
import { MobileExportBar } from '@/features/studio/export-panel';
import { StudioProvider } from '@/features/studio/studio-provider';

export const Route = createFileRoute('/_studio')({
  component: StudioLayout
});

function StudioLayout() {
  return (
    <StudioProvider>
      <Header />
      <main className="mx-auto grid max-w-7xl gap-8 px-4 pt-4 pb-32 md:grid-cols-[18rem_minmax(0,1fr)] md:px-6 md:pt-8 md:pb-20 lg:grid-cols-[21rem_minmax(0,1fr)] lg:gap-10">
        <div className="min-w-0 md:sticky md:top-22 md:self-start">
          <Editor />
        </div>
        <div className="min-w-0">
          <Outlet />
        </div>
      </main>
      <MobileExportBar />
    </StudioProvider>
  );
}
