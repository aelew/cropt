import { Link } from '@tanstack/react-router';

import { APP_NAME } from '@/lib/meta';
import { platforms } from '@/platforms/specs';

export function Header() {
  return (
    <header className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-2 px-4 pt-4 sm:px-6">
      <Link to="/" className="flex h-11 items-center gap-2.5 text-lg font-bold">
        <img src="/favicon.svg" alt="" width={28} height={28} />
        {APP_NAME}
      </Link>
      <nav
        aria-label="Platforms"
        className="-mx-4 flex overflow-x-auto px-2 max-md:w-screen sm:mx-0 sm:px-0"
      >
        {platforms.map(({ id, name, path }) => (
          <Link
            key={id}
            to={path}
            className="text-graphite after:bg-crayon hover:text-ink aria-[current=page]:text-ink relative grid h-11 shrink-0 place-items-center px-3 text-sm font-medium -outline-offset-2 transition-colors after:absolute after:inset-x-3 after:bottom-1 after:h-1 after:rounded-full after:opacity-0 aria-[current=page]:after:opacity-100"
          >
            {name}
          </Link>
        ))}
      </nav>
    </header>
  );
}
