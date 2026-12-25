import { Tabs as TabsPrimitive } from '@base-ui/react/tabs';

import { Tabs, TabsContent } from '@/components/ui/tabs';
import { NamesEditableContext } from './identity-context';
import { MockSurface } from './mock';
import { SchemeToggle } from './scheme-toggle';
import { CropGuide } from './size-guide';
import { SizeStrip } from './size-strip';
import type { Platform } from './specs';
import type { PreviewView } from './types';

interface PlatformPageProps {
  spec: Platform;
  views: Array<PreviewView>;
}

export function PlatformPage({ spec, views }: PlatformPageProps) {
  return (
    <div className="flex flex-col gap-8 md:gap-12">
      <Tabs defaultValue={views[0].id} className="gap-3">
        <div className="flex items-center gap-x-3 max-md:flex-wrap">
          <h2 className="headline-sm flex-1 text-lg md:hidden">Previews</h2>
          <div className="scroll-fade-x scroll-fade-8 -ml-0.5 min-w-0 flex-1 [scrollbar-width:none] overflow-x-auto max-md:order-last max-md:-mx-4 max-md:basis-[calc(100%+2rem)] max-md:px-3.5">
            <TabsPrimitive.List
              aria-label={`${spec.name} previews`}
              className="relative isolate flex w-fit"
            >
              <TabsPrimitive.Indicator
                renderBeforeHydration
                className="pointer-events-none absolute inset-y-0 left-0 -z-10 my-auto h-10 w-(--active-tab-width) translate-x-(--active-tab-left) transition-[translate,width] duration-250 ease-[cubic-bezier(0.2,0,0,1)] md:h-8"
              >
                <span className="bg-muted absolute inset-x-0.5 inset-y-0 rounded-lg md:rounded-md" />
              </TabsPrimitive.Indicator>
              {views.map(({ id, label }) => (
                <TabsPrimitive.Tab
                  key={id}
                  value={id}
                  className="text-muted-foreground hover:text-foreground data-active:text-foreground focus-visible:ring-ring flex h-11 shrink-0 items-center rounded-md px-3 text-sm font-medium tracking-tight whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset max-md:px-2 md:h-9"
                  onClick={({ currentTarget }) =>
                    currentTarget.scrollIntoView({
                      block: 'nearest',
                      inline: 'center'
                    })
                  }
                >
                  {label}
                </TabsPrimitive.Tab>
              ))}
            </TabsPrimitive.List>
          </div>
          {spec.colors.light !== spec.colors.dark && <SchemeToggle />}
        </div>
        {views.map(({ id, Component }) => (
          // hide the exit panel so two previews do not take up space during a tab switch
          <TabsContent
            key={id}
            value={id}
            className="focus-visible:ring-ring rounded-xl focus-visible:ring-2 data-ending-style:hidden"
          >
            <MockSurface
              excludeFromSnippet
              spec={spec}
              className="bg-mock-page overflow-hidden rounded-xl border"
            >
              <NamesEditableContext value>
                <Component />
              </NamesEditableContext>
            </MockSurface>
          </TabsContent>
        ))}
      </Tabs>

      <section>
        <h2 className="headline text-xl text-balance md:text-2xl">
          {spec.name} profile picture sizes
        </h2>
        <p className="text-muted-foreground mt-2 mb-4 text-pretty">
          {'sizeNote' in spec ? spec.sizeNote : 'Actual size on desktop'}
        </p>
        <SizeStrip spec={spec} />
      </section>
      <CropGuide spec={spec} />
    </div>
  );
}
