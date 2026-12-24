import { createFileRoute, Outlet, useLocation } from '@tanstack/react-router';

import { Header } from '@/components/header';
import { PlatformLogo } from '@/components/platform-logo';
import { Editor } from '@/features/studio/editor';
import { StudioProvider } from '@/features/studio/studio-provider';
import { platforms } from '@/platforms/specs';

export const Route = createFileRoute('/_studio')({
  component: StudioLayout
});

function StudioLayout() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const platform = platforms.find(({ path }) => path === pathname);

  return (
    <StudioProvider>
      <div className="mx-auto max-w-6xl">
        <Header />
        <main className="px-4 pb-24 [--mat-height:27svh] max-md:has-[[data-dock-open]]:pb-[calc(var(--mat-height)+18rem+env(safe-area-inset-bottom))] md:px-7 md:pb-20">
          {platform ? (
            <PageIntro
              platformId={platform.id}
              title={`${platform.name} profile picture preview`}
              text={platform.intro}
            />
          ) : (
            <PageIntro
              title="Profile picture preview"
              text="Preview your crop at actual size on six platforms. Export a square photo for each."
            />
          )}
          <div aria-hidden className="studio-ruler mb-6 md:mb-8" />
          <div className="grid md:grid-cols-[18rem_minmax(0,1fr)] md:gap-8 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-9">
            <div className="min-w-0 md:sticky md:top-32 md:self-start">
              <Editor />
            </div>
            <div id="previews" className="min-w-0 scroll-mt-20">
              <Outlet />
            </div>
          </div>
        </main>
      </div>
    </StudioProvider>
  );
}

interface PageIntroProps {
  platformId?: (typeof platforms)[number]['id'];
  title: string;
  text: string;
}

function PageIntro({ platformId, title, text }: PageIntroProps) {
  return (
    <div className="flex items-center justify-between gap-8 pt-8 pb-5 md:pt-16 md:pb-7">
      <div>
        <h1 className="headline text-2xl leading-tight text-balance md:text-[1.875rem]">
          {platformId && (
            <PlatformLogo
              id={platformId}
              className="mr-2 inline-block size-[0.95em] align-[-0.1em] md:mr-2.5"
            />
          )}
          {title}
        </h1>
        <p className="text-muted-foreground mt-1.5 max-w-3xl text-sm text-pretty">
          {text}
        </p>
      </div>
      <CropDiagram />
    </div>
  );
}

function CropDiagram() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 168 64"
      fill="none"
      stroke="currentColor"
      className="text-muted-foreground hidden w-42 shrink-0 md:block"
    >
      {Array.from({ length: 7 }, (_, step) => (
        <rect
          key={step}
          x={6 + step * 17}
          y="5"
          width="54"
          height="54"
          rx={step * 4.5}
          strokeOpacity={step === 0 ? 0.8 : 0.32}
        />
      ))}
      <circle
        cx="135"
        cy="32"
        r="27"
        className="fill-blue-500/10 stroke-blue-500"
        strokeWidth="1.5"
      />
      <path d="M130 32h10M135 27v10" className="stroke-blue-500" />
      <path
        d="M4 3h4v4H4zM58 3h4v4h-4zM4 57h4v4H4zM58 57h4v4h-4z"
        className="fill-background"
      />
    </svg>
  );
}
