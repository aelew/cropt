import { Link, useLocation } from '@tanstack/react-router';
import { useEffect, useRef } from 'react';

import { buttonVariants } from '@/components/ui/button';
import { APP_NAME } from '@/lib/meta';
import { platforms } from '@/platforms/specs';

export function Header() {
  const navRef = useRef<HTMLElement>(null);
  const pathname = useLocation({ select: (location) => location.pathname });

  // phones scroll this row, so current platform could sit out of sight
  useEffect(() => {
    const nav = navRef.current;
    const current = nav?.querySelector<HTMLElement>('[aria-current="page"]');

    if (nav && current) {
      const navBox = nav.getBoundingClientRect();
      const box = current.getBoundingClientRect();

      nav.scrollLeft +=
        box.left + box.width / 2 - navBox.left - navBox.width / 2;
    }
  }, [pathname]);

  return (
    <header className="bg-background/90 sticky top-0 z-20 border-b backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center md:gap-6 md:px-6">
        <Link
          to="/"
          className="flex h-11 shrink-0 items-center gap-2.5 pr-2 pl-4 font-semibold md:px-0"
        >
          <img src="/favicon.svg" alt="" width={28} height={28} />
          <span className="max-md:sr-only">{APP_NAME}</span>
        </Link>
        <nav
          ref={navRef}
          aria-label="Platforms"
          className="flex h-full min-w-0 flex-1 [scrollbar-width:none] items-center gap-1 overflow-x-auto px-2"
        >
          {platforms.map(({ id, name, path }) => (
            <Link
              key={id}
              to={path}
              className={buttonVariants({
                variant: 'ghost',
                className:
                  'text-muted-foreground aria-[current=page]:bg-muted aria-[current=page]:text-foreground shrink-0 max-md:h-11'
              })}
            >
              {name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
