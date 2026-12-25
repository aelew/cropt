import { Link, useLocation } from '@tanstack/react-router';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import { PlatformLogo } from '@/components/platform-logo';
import { buttonVariants } from '@/components/ui/button';
import { shapeAt } from '@/features/crop/shapes';
import { APP_NAME, REPO_URL } from '@/lib/meta';
import { cn } from '@/lib/utils';
import { platforms } from '@/platforms/specs';
import { useRoutePlatform } from '@/platforms/use-route-platform';

const STRIP_QUERY = '(width < 68rem)';

// on phones, display: contents lets only the platform row stick
export function Header() {
  const highlightRef = useRef<HTMLSpanElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const [isLogoVisible, setIsLogoVisible] = useState(true);
  const pathname = useLocation({ select: (location) => location.pathname });
  const cropping = Boolean(shapeAt(pathname));
  const routePlatform = useRoutePlatform();

  useEffect(() => {
    if (!logoRef.current) return;

    const observer = new IntersectionObserver(([entry]) =>
      setIsLogoVisible(entry.isIntersecting)
    );

    observer.observe(logoRef.current);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) {
        return;
      }

      const before = nav.scrollLeft;
      nav.scrollLeft += event.deltaY;

      if (nav.scrollLeft !== before) event.preventDefault();
    };

    // onWheel is passive, so it cannot prevent page scroll
    nav.addEventListener('wheel', handleWheel, { passive: false });

    return () => nav.removeEventListener('wheel', handleWheel);
  }, []);

  useLayoutEffect(() => {
    const highlight = highlightRef.current;
    const logo = logoRef.current;
    const nav = navRef.current;

    if (!highlight || !logo || !nav) return;

    const current = nav.querySelector<HTMLElement>('[aria-current="page"]');

    const centerCurrent = () => {
      if (!current) return;

      const navBox = nav.getBoundingClientRect();
      const box = current.getBoundingClientRect();

      nav.scrollLeft +=
        box.left + box.width / 2 - navBox.left - navBox.width / 2;
    };

    centerCurrent();
    updateNavFade(nav);

    // first placement starts from rest so the highlight slides in on load
    if (!highlight.style.width) {
      moveInstantly(highlight, getRestPosition(nav, logo));
    }

    const getTarget = () =>
      current ? getPosition(nav, current) : getRestPosition(nav, logo);

    let target = getTarget();
    applyPosition(highlight, target);

    const observer = new ResizeObserver(() => {
      centerCurrent();
      updateNavFade(nav);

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
      <div className="mx-auto flex items-center max-md:contents md:h-16 md:gap-3 md:px-7">
        <div className="flex h-14 items-center justify-between px-4 md:h-full md:px-0">
          <Link
            ref={logoRef}
            to="/"
            activeOptions={{ exact: true }}
            className="focus-visible:ring-ring flex h-full items-center gap-2 rounded-md transition-opacity duration-200 outline-none hover:opacity-85 focus-visible:ring-2 md:h-9"
          >
            <LogoMark size={28} />
            <span className="headline-sm text-lg max-[345px]:sr-only">
              {APP_NAME}
            </span>
          </Link>
          <GitHubLink className="mr-2 ml-auto md:hidden" />
          <ToolSwitch cropping={cropping} className="md:hidden" />
        </div>
        <div
          inert={cropping}
          className="max-md:header-fade min-w-0 transition-[opacity,height] duration-150 inert:opacity-0 motion-reduce:transition-none max-md:sticky max-md:top-0 max-md:z-20 max-md:h-12 max-md:[--fade-overhang:1.25rem] max-md:inert:h-0 max-md:inert:overflow-clip md:flex md:h-full md:max-[68rem]:absolute md:max-[68rem]:inset-x-0 md:max-[68rem]:mx-auto md:max-[68rem]:w-fit md:max-[68rem]:max-w-[calc(100%-30rem)] min-[68rem]:flex-1"
        >
          <Link
            to="/"
            aria-label={`${APP_NAME} home`}
            inert={isLogoVisible}
            onClick={(event) => {
              if (
                pathname !== '/' ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
              ) {
                return;
              }

              event.preventDefault();
              window.scrollTo({ top: 0 });
            }}
            className="focus-visible:ring-ring absolute inset-y-0 left-0 z-10 flex items-center rounded-md px-2 transition-opacity duration-200 outline-none focus-visible:ring-2 focus-visible:ring-inset inert:opacity-0 md:hidden"
          >
            <LogoMark size={24} />
          </Link>
          <nav
            ref={navRef}
            aria-label="Platforms"
            onScroll={(event) => updateNavFade(event.currentTarget)}
            className="relative isolate flex min-w-0 [scrollbar-width:none] max-[68rem]:overflow-x-auto max-[68rem]:overscroll-x-contain max-[68rem]:mask-[linear-gradient(to_right,transparent,#000b_calc(var(--fade-left,0px)/2),black_var(--fade-left,0px),black_calc(100%_-_var(--fade-right,2rem)),#000b_calc(100%_-_var(--fade-right,2rem)/2),transparent)] max-md:mx-auto max-md:w-66 max-md:max-w-[calc(100%-5rem)] max-[21.5rem]:w-54 md:h-full md:items-center min-[68rem]:ml-4 min-[68rem]:flex-1"
          >
            <span
              ref={highlightRef}
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 -z-10 my-auto h-10 opacity-0 transition-[transform,width,opacity] duration-250 ease-[cubic-bezier(0.2,0,0,1)] min-[68rem]:h-8"
            >
              <span className="bg-muted absolute inset-x-1 inset-y-0 rounded-lg min-[68rem]:inset-x-0.5 min-[68rem]:rounded-md" />
            </span>
            {platforms.map(({ id, name, path }) => (
              <Link
                key={id}
                to={path}
                aria-current={id === routePlatform?.id ? 'page' : undefined}
                className="text-muted-foreground hover:text-foreground aria-[current=page]:text-foreground focus-visible:ring-ring group max-[68rem]:active:bg-muted flex shrink-0 items-center gap-1.5 px-3 text-sm font-medium tracking-tight transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset max-[68rem]:size-12 max-[68rem]:justify-center max-[68rem]:rounded-lg min-[68rem]:h-9 min-[68rem]:px-2 min-[72rem]:px-2.5"
              >
                <PlatformLogo
                  id={id}
                  className="size-6 shrink-0 transition-transform max-[68rem]:group-active:scale-90 min-[68rem]:size-4"
                />
                <span className="max-[68rem]:sr-only">{name}</span>
              </Link>
            ))}
          </nav>
        </div>
        <GitHubLink className="ml-auto max-md:hidden" />
        <ToolSwitch cropping={cropping} className="max-md:hidden" />
      </div>
    </header>
  );
}

function updateNavFade(nav: HTMLElement) {
  const remaining = nav.scrollWidth - nav.clientWidth - nav.scrollLeft;

  nav.style.setProperty('--fade-left', nav.scrollLeft > 1 ? '2rem' : '0px');
  nav.style.setProperty('--fade-right', remaining > 1 ? '2rem' : '0px');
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

function getRestPosition(nav: HTMLElement, logo: HTMLElement) {
  if (window.matchMedia(STRIP_QUERY).matches) {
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

interface GitHubLinkProps {
  className: string;
}

function GitHubLink({ className }: GitHubLinkProps) {
  return (
    // new tab keeps photo and crop, which live only in memory
    <a
      href={REPO_URL}
      target="_blank"
      rel="noreferrer"
      className={buttonVariants({
        variant: 'outline',
        size: 'sm',
        className: cn(
          'relative gap-1.5 max-md:after:absolute max-md:after:-inset-2',
          className
        )
      })}
    >
      <GitHubMark />
      <span className="max-[72rem]:sr-only">
        Star<span className="sr-only"> on GitHub</span>
      </span>
    </a>
  );
}

function GitHubMark() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
    </svg>
  );
}

function ToolSwitch({
  cropping,
  className
}: {
  cropping: boolean;
  className: string;
}) {
  return (
    <nav
      aria-label="Tools"
      className={cn(
        'bg-muted flex shrink-0 rounded-lg p-1 text-xs font-medium',
        className
      )}
    >
      {(
        [
          { to: '/', label: 'Preview' },
          { to: '/crop', label: 'Cropper' }
        ] as const
      ).map(({ to, label }) => (
        <Link
          key={to}
          to={to}
          className={cn(
            'rounded-md px-3 py-2',
            (to === '/crop') === cropping
              ? 'bg-card shadow-xs'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
