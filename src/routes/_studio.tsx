import { createFileRoute, Outlet, useMatches } from '@tanstack/react-router';

import { Header } from '@/components/header';
import { PlatformLogo } from '@/components/platform-logo';
import { shapeAt } from '@/features/crop/shapes';
import { DropOverlay } from '@/features/studio/drop-overlay';
import { Editor } from '@/features/studio/editor';
import { StudioProvider } from '@/features/studio/studio-provider';
import { IdentityProvider } from '@/platforms/identity';
import type { PlatformId } from '@/platforms/specs';
import { useRoutePlatform } from '@/platforms/use-route-platform';

export const Route = createFileRoute('/_studio')({
  component: StudioLayout
});

function StudioLayout() {
  const shape = useMatches({
    select: (matches) => shapeAt(matches.at(-1)?.pathname ?? '/')
  });

  return (
    <StudioProvider shape={shape}>
      <div className="mx-auto max-w-6xl">
        <Header />
        <main className="px-4 pb-24 max-md:has-[[data-dock-open]]:pb-[calc(var(--mat-height)+18rem+env(safe-area-inset-bottom))] md:px-7 md:pb-20">
          <IdentityProvider>
            {shape ? <Outlet /> : <PlatformStudio />}
          </IdentityProvider>
        </main>
      </div>
      <DropOverlay />
    </StudioProvider>
  );
}

interface PageIntroProps {
  platformId?: PlatformId;
  title: string;
  text: string;
}

function PageIntro({ platformId, title, text }: PageIntroProps) {
  return (
    <div className="flex items-center justify-between gap-8 pt-6 pb-5 md:pt-8 md:pb-7">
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

function PlatformStudio() {
  const platform = useRoutePlatform();

  return (
    <>
      {platform ? (
        <PageIntro
          platformId={platform.id}
          title={`${platform.name} profile picture preview`}
          text={platform.intro}
        />
      ) : (
        <PageIntro
          title="Profile picture preview"
          text="See how your photo looks on social media before you upload it."
        />
      )}
      <div aria-hidden className="studio-ruler mb-6 md:mb-8" />
      <div className="grid md:grid-cols-[minmax(0,1fr)_18rem] md:gap-8 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-9">
        <div className="min-w-0 md:sticky md:top-26 md:order-last md:self-start">
          <Editor />
        </div>
        <div
          id="previews"
          className={
            platform
              ? 'min-w-0 scroll-mt-20 max-md:scroll-mt-36'
              : 'min-w-0 scroll-mt-20'
          }
        >
          <Outlet />
        </div>
      </div>
    </>
  );
}
