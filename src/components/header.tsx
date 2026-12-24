import { Link, useLocation } from '@tanstack/react-router';
import { ShieldCheckIcon } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import { PlatformLogo } from '@/components/platform-logo';
import { PHONE_QUERY } from '@/lib/media';
import { APP_NAME } from '@/lib/meta';
import { platforms } from '@/platforms/specs';

// on phones, display: contents lets only the platform row stick
export function Header() {
  const highlightRef = useRef<HTMLSpanElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const [isLogoVisible, setIsLogoVisible] = useState(true);
  const pathname = useLocation({ select: (location) => location.pathname });

  useEffect(() => {
    if (!logoRef.current) return;

    const observer = new IntersectionObserver(([entry]) =>
      setIsLogoVisible(entry.isIntersecting)
    );

    observer.observe(logoRef.current);

    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const highlight = highlightRef.current;
    const logo = logoRef.current;
    const nav = navRef.current;

    if (!highlight || !logo || !nav) return;

    const current = nav.querySelector<HTMLElement>('[aria-current="page"]');

    // center the active platform in case it sits outside the visible phone nav
    if (current) {
      const navBox = nav.getBoundingClientRect();
      const box = current.getBoundingClientRect();

      nav.scrollLeft +=
        box.left + box.width / 2 - navBox.left - navBox.width / 2;
    }

    // first placement starts from rest so the highlight slides in on load
    if (!highlight.style.width) {
      moveInstantly(highlight, getRestPosition(nav, logo));
    }

    const getTarget = () =>
      current ? getPosition(nav, current) : getRestPosition(nav, logo);

    let target = getTarget();
    applyPosition(highlight, target);

    // follow layout changes such as breakpoints and font loads without sliding
    const observer = new ResizeObserver(() => {
      const next = getTarget();
      if (next.left === target.left && next.width === target.width) return;

      target = next;
      moveInstantly(highlight, target);
    });

    observer.observe(nav);
    if (current) observer.observe(current);

    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header className="md:header-fade max-md:contents md:sticky md:top-0 md:z-20">
      <div className="mx-auto flex items-center max-md:contents md:h-16 md:gap-6 md:px-7 lg:gap-8">
        <div className="flex h-14 items-center justify-between px-4 md:h-full md:px-0">
          <Link
            ref={logoRef}
            to="/"
            activeOptions={{ exact: true }}
            className="focus-visible:ring-ring flex h-full items-center gap-2 rounded-md transition-opacity duration-200 outline-none hover:opacity-85 focus-visible:ring-2 md:h-9"
          >
            <LogoMark size={28} />
            <span className="headline-sm text-lg">{APP_NAME}</span>
          </Link>
          <DeviceNote className="md:hidden" />
        </div>
        <div className="max-md:header-fade max-md:sticky max-md:top-0 max-md:z-20 max-md:[--fade-overhang:1.25rem] md:contents">
          {/* replace the logo once it scrolls out of view on phones */}
          <Link
            to="/"
            aria-label={`${APP_NAME} home`}
            inert={isLogoVisible}
            className="focus-visible:ring-ring absolute inset-y-0 left-0 z-10 flex items-center rounded-md px-2 transition-opacity duration-200 outline-none focus-visible:ring-2 focus-visible:ring-inset inert:opacity-0 md:hidden"
          >
            <LogoMark size={24} />
          </Link>
          <nav
            ref={navRef}
            aria-label="Platforms"
            className="relative isolate flex min-w-0 [scrollbar-width:none] max-md:justify-center-safe max-md:overflow-x-auto max-md:px-2 md:h-full md:flex-1 md:items-center"
          >
            <span
              ref={highlightRef}
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 -z-10 my-auto h-10 opacity-0 transition-[transform,width,opacity] duration-250 ease-[cubic-bezier(0.2,0,0,1)] md:h-8"
            >
              <span className="bg-muted absolute inset-x-1 inset-y-0 rounded-lg md:inset-x-0.5 md:rounded-md" />
            </span>
            {platforms.map(({ id, name, path }) => (
              <Link
                key={id}
                to={path}
                className="text-muted-foreground hover:text-foreground aria-[current=page]:text-foreground focus-visible:ring-ring group max-md:active:bg-muted flex shrink-0 items-center gap-1.5 px-3 text-sm font-medium tracking-tight transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset max-md:size-12 max-md:justify-center max-md:rounded-lg max-md:max-[359px]:size-10 md:h-9"
              >
                <PlatformLogo
                  id={id}
                  className="size-6 shrink-0 transition-transform max-md:group-active:scale-90 md:size-4"
                />
                <span className="max-md:sr-only">{name}</span>
              </Link>
            ))}
          </nav>
        </div>
        <DeviceNote className="max-lg:hidden" />
      </div>
    </header>
  );
}

interface LogoMarkProps {
  size: number;
}

function LogoMark({ size }: LogoMarkProps) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 32 32">
      <path
        fill="currentColor"
        d="M5 3h13a4 4 0 0 1 4 4v2a13 13 0 0 0-13 13H5a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Z"
      />
      <circle cx="22" cy="22" r="9" fill="#3b82f6" />
    </svg>
  );
}

interface HighlightPosition {
  left: number;
  width: number;
  opacity: number;
}

function getPosition(nav: HTMLElement, element: HTMLElement) {
  const navBox = nav.getBoundingClientRect();
  const box = element.getBoundingClientRect();

  return {
    left: box.left - navBox.left + nav.scrollLeft,
    width: box.width,
    opacity: 1
  };
}

// hidden spot for pages without an active platform: behind the logo, or past the left edge on phones
function getRestPosition(nav: HTMLElement, logo: HTMLElement) {
  if (window.matchMedia(PHONE_QUERY).matches) {
    return { left: -48, width: 48, opacity: 0 };
  }

  return { ...getPosition(nav, logo), opacity: 0 };
}

function applyPosition(
  highlight: HTMLElement,
  { left, width, opacity }: HighlightPosition
) {
  highlight.style.transform = `translateX(${left}px)`;
  highlight.style.width = `${width}px`;
  highlight.style.opacity = `${opacity}`;
}

function moveInstantly(highlight: HTMLElement, position: HighlightPosition) {
  highlight.style.transition = 'none';
  applyPosition(highlight, position);

  // force a reflow so the browser commits this position before transitions return
  highlight.getBoundingClientRect();
  highlight.style.transition = '';
}

interface DeviceNoteProps {
  className: string;
}

function DeviceNote({ className }: DeviceNoteProps) {
  return (
    <p
      className={`text-muted-foreground flex items-center gap-1 text-xs ${className}`}
    >
      <ShieldCheckIcon strokeWidth={1.5} aria-hidden className="size-4" />
      Photos processed on-device
    </p>
  );
}
