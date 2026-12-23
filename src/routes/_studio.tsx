import { createFileRoute, Outlet, useLocation } from '@tanstack/react-router';

import { Header } from '@/components/header';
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
      <Header />
      <main className="mx-auto max-w-7xl px-4 pt-6 pb-32 md:px-6 md:pt-10 md:pb-20">
        {platform ? (
          <PageIntro
            title={`${platform.name} profile picture preview`}
            text={platform.intro}
          />
        ) : (
          <PageIntro
            title="See your profile picture at its real size"
            text="Crop your photo once, check it everywhere it will show up, then export a file for each platform."
          />
        )}
        <div className="mt-5 grid md:mt-8 md:grid-cols-[18rem_minmax(0,1fr)] md:gap-8 lg:grid-cols-[21rem_minmax(0,1fr)] lg:gap-10">
          <div className="min-w-0 md:sticky md:top-20 md:self-start">
            <Editor />
          </div>
          <div id="previews" className="min-w-0 scroll-mt-16">
            <Outlet />
          </div>
        </div>
      </main>
    </StudioProvider>
  );
}

interface PageIntroProps {
  title: string;
  text: string;
}

function PageIntro({ title, text }: PageIntroProps) {
  return (
    <div>
      <h1 className="headline text-[1.75rem] leading-[1.08] text-balance md:text-4xl lg:text-5xl">
        {title}
      </h1>
      <p className="text-muted-foreground mt-2.5 max-w-[62ch] text-pretty md:mt-4 md:text-lg">
        {text}
      </p>
    </div>
  );
}
