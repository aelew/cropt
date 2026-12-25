import { TanStackDevtools } from '@tanstack/react-devtools';
import type { QueryClient } from '@tanstack/react-query';
import {
  createRootRouteWithContext,
  HeadContent,
  Link,
  ScriptOnce,
  Scripts
} from '@tanstack/react-router';
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools';
import type { PropsWithChildren } from 'react';

import { CropMarks } from '@/components/crop-marks';
import { Header } from '@/components/header';
import { buttonVariants } from '@/components/ui/button';
import TanStackQueryDevtools from '@/integrations/tanstack-query/devtools';
import { APP_NAME } from '@/lib/meta';
import appCss from '../styles.css?url';

interface RootRouteContext {
  queryClient: QueryClient;
}

// apply the system theme before first paint because prerendered HTML cannot detect it
const SYSTEM_THEME_SCRIPT = `(() => {
  const query = matchMedia('(prefers-color-scheme: dark)');
  const apply = () => {
    const root = document.documentElement;
    root.classList.toggle('dark', query.matches);
    root.style.colorScheme = query.matches ? 'dark' : 'light';
  };
  apply();
  query.addEventListener('change', apply);
})()`;

const PLAUSIBLE_INIT_SCRIPT = `window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};
plausible.init()`;

const PHOTO_WAITING_SCRIPT = `document.addEventListener('change', ({ target }) => {
  if (target.type === 'file') {
    document.documentElement.toggleAttribute('data-photo-waiting', target.files.length > 0);
  }
})`;

export const Route = createRootRouteWithContext<RootRouteContext>()({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1, viewport-fit=cover'
      },
      { name: 'color-scheme', content: 'light dark' }
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }
    ],
    scripts: import.meta.env.VITE_PLAUSIBLE_SCRIPT_URL
      ? [
          { src: import.meta.env.VITE_PLAUSIBLE_SCRIPT_URL, async: true },
          { children: PLAUSIBLE_INIT_SCRIPT }
        ]
      : []
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFound
});

function RootDocument({ children }: PropsWithChildren) {
  return (
    <html
      lang="en"
      className="motion-safe:scroll-smooth"
      suppressHydrationWarning
    >
      <head>
        <HeadContent />
      </head>
      <body>
        <ScriptOnce>{SYSTEM_THEME_SCRIPT}</ScriptOnce>
        <ScriptOnce>{PHOTO_WAITING_SCRIPT}</ScriptOnce>
        {children}
        <TanStackDevtools
          config={{ triggerHidden: true }}
          plugins={[
            {
              name: 'TanStack Router',
              render: <TanStackRouterDevtoolsPanel />
            },
            TanStackQueryDevtools
          ]}
        />
        <Scripts />
      </body>
    </html>
  );
}

function NotFound() {
  return (
    <div className="mx-auto max-w-6xl">
      {/* head() cannot tell that no route matched */}
      <title>{`Page Not Found | ${APP_NAME}`}</title>
      <Header />
      <main className="px-4 pt-6 pb-20 md:pt-20">
        <div className="cutting-mat relative mx-auto grid aspect-square w-full max-w-sm place-items-center rounded-xl">
          <CropMarks />
          <div className="relative flex flex-col items-center px-12 text-center">
            <h1 className="headline text-2xl text-balance">
              There is no page here
            </h1>
            <p className="text-mat-foreground/80 mt-2 mb-4 text-sm text-pretty">
              The link may be mistyped
            </p>
            <Link
              to="/"
              className={buttonVariants({ size: 'lg', className: 'h-11 px-5' })}
            >
              Go to the photo editor
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
