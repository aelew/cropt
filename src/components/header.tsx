import { Link, useLocation } from '@tanstack/react-router';
import { LockIcon } from 'lucide-react';
import { useEffect, useRef } from 'react';

import { APP_NAME } from '@/lib/meta';
import { platforms } from '@/platforms/specs';

/** On phones only the platform row sticks, which `contents` allows by removing the header box. */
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
    <header className="bg-card max-md:contents md:sticky md:top-0 md:z-20 md:border-b">
      <div className="mx-auto flex max-w-7xl items-center max-md:contents md:h-14 md:gap-8 md:px-6">
        <div className="bg-card flex h-14 items-center justify-between px-4 md:px-0">
          <Link
            to="/"
            className="focus-visible:ring-ring flex h-11 items-center gap-2 rounded-md outline-none focus-visible:ring-2"
          >
            <img src="/favicon.svg" alt="" width={28} height={28} />
            <span className="headline text-xl">{APP_NAME}</span>
          </Link>
          <DeviceNote className="md:hidden" />
        </div>
        <nav
          ref={navRef}
          aria-label="Platforms"
          className="bg-card flex min-w-0 [scrollbar-width:none] overflow-x-auto max-md:sticky max-md:top-0 max-md:z-20 max-md:justify-between max-md:border-b max-md:px-2 md:h-full md:flex-1"
        >
          {platforms.map(({ id, name, path }) => (
            <Link
              key={id}
              to={path}
              className="text-muted-foreground hover:text-foreground aria-[current=page]:text-foreground after:bg-ring focus-visible:ring-ring relative flex shrink-0 items-center px-3 text-sm font-medium transition-colors outline-none after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:opacity-0 focus-visible:ring-2 focus-visible:ring-inset aria-[current=page]:after:opacity-100 max-md:h-11 max-md:min-w-8 max-md:justify-center max-md:px-1.5 max-md:text-[13px] md:after:inset-x-3"
            >
              {name}
            </Link>
          ))}
        </nav>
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
      <LockIcon strokeWidth={1.5} aria-hidden className="size-4" />
      Photos stay on your device
    </p>
  );
}
