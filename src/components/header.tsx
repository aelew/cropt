import { Link, useLocation } from '@tanstack/react-router';
import { ShieldCheckIcon } from 'lucide-react';
import { useLayoutEffect, useRef } from 'react';

import { PlatformLogo } from '@/components/platform-logo';
import { APP_NAME } from '@/lib/meta';
import { platforms } from '@/platforms/specs';

/** On phones only the platform row sticks, which `contents` allows by removing the header box. */
export function Header() {
  const previousHighlight = useRef<HTMLElement | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const pathname = useLocation({ select: (location) => location.pathname });

  // phones scroll this row, so current platform could sit out of sight
  useLayoutEffect(() => {
    const nav = navRef.current;
    const current = nav?.querySelector<HTMLElement>('[aria-current="page"]');

    if (nav && current) {
      const navBox = nav.getBoundingClientRect();
      const box = current.getBoundingClientRect();

      nav.scrollLeft +=
        box.left + box.width / 2 - navBox.left - navBox.width / 2;
    }

    const highlight = current?.querySelector<HTMLElement>('[data-highlight]');
    const previous = previousHighlight.current;

    previousHighlight.current = highlight ?? null;

    if (
      !highlight ||
      previous === highlight ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    if (!previous) {
      const fade = highlight.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 200,
        easing: 'ease-out'
      });

      return () => fade.cancel();
    }

    const from = previous.getBoundingClientRect();
    const to = highlight.getBoundingClientRect();

    const animation = highlight.animate(
      [
        {
          transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scaleX(${from.width / to.width})`
        },
        { transform: 'none' }
      ],
      { duration: 260, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );

    return () => animation.cancel();
  }, [pathname]);

  return (
    <header className="md:header-fade max-md:contents md:sticky md:top-0 md:z-20">
      <div className="mx-auto flex items-center max-md:contents md:h-16 md:gap-6 md:px-7 lg:gap-8">
        <div className="flex h-14 items-center justify-between px-4 md:h-full md:px-0">
          <Link
            to="/"
            activeOptions={{ exact: true }}
            className="focus-visible:ring-ring flex h-full items-center gap-2 rounded-md transition-opacity duration-200 outline-none hover:opacity-85 focus-visible:ring-2 md:h-9"
          >
            <img src="/favicon.svg" alt="" width={28} height={28} />
            <span className="headline text-lg">{APP_NAME}</span>
          </Link>
          <DeviceNote className="md:hidden" />
        </div>
        <div className="max-md:header-fade max-md:sticky max-md:top-0 max-md:z-20 max-md:[--fade-height:2rem] md:contents">
          <nav
            ref={navRef}
            aria-label="Platforms"
            className="flex min-w-0 [scrollbar-width:none] max-md:justify-center-safe max-md:overflow-x-auto max-md:px-2 md:h-full md:flex-1 md:items-center"
          >
            {platforms.map(({ id, name, path }) => (
              <Link
                key={id}
                to={path}
                className="text-muted-foreground hover:text-foreground aria-[current=page]:text-foreground focus-visible:ring-ring group max-md:active:bg-muted relative isolate flex shrink-0 items-center gap-1.5 px-3 text-sm font-medium tracking-tight transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset max-md:size-12 max-md:justify-center max-md:rounded-lg md:h-9"
              >
                <PlatformLogo
                  id={id}
                  className="size-6 shrink-0 transition-transform max-md:group-active:scale-90 md:size-4"
                />
                <span className="max-md:sr-only">{name}</span>
                <span
                  aria-hidden
                  data-highlight
                  className="bg-muted pointer-events-none absolute inset-x-1 -z-10 h-10 origin-left rounded-lg opacity-0 group-aria-[current=page]:opacity-100 md:inset-x-0.5 md:h-8 md:rounded-md"
                />
              </Link>
            ))}
          </nav>
        </div>
        <DeviceNote className="max-lg:hidden" />
      </div>
    </header>
  );
}

interface DeviceNoteProps {
  className: string;
}

function DeviceNote({ className }: DeviceNoteProps) {
  return (
    <p
      className={`text-muted-foreground flex items-center gap-2 text-xs ${className}`}
    >
      <ShieldCheckIcon strokeWidth={1.5} aria-hidden className="size-4" />
      Photos processed on-device
    </p>
  );
}
