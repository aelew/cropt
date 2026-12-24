import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MockSurface } from './mock';
import { SchemeToggle } from './scheme-toggle';
import { SizeStrip } from './size-strip';
import type { PlatformSpec, PreviewView } from './types';

interface PlatformPageProps {
  spec: PlatformSpec;
  views: Array<PreviewView>;
}

export function PlatformPage({ spec, views }: PlatformPageProps) {
  return (
    <div className="flex flex-col gap-8 md:gap-12">
      <Tabs defaultValue={views[0].id} className="gap-3">
        <div className="flex items-center gap-3">
          {/* let tabs scroll to the screen edge without shifting the first tab off the page gutter */}
          <div className="scroll-fade-x scroll-fade-8 min-w-0 flex-1 [scrollbar-width:none] overflow-x-auto max-md:-ml-4 max-md:pl-4">
            <TabsList
              aria-label={`${spec.name} previews`}
              className="group-data-horizontal/tabs:max-md:h-11"
            >
              {views.map(({ id, label }) => (
                <TabsTrigger
                  key={id}
                  value={id}
                  className="px-3 max-md:px-2"
                  onClick={({ currentTarget }) =>
                    currentTarget.scrollIntoView({
                      block: 'nearest',
                      inline: 'center'
                    })
                  }
                >
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
          <SchemeToggle />
        </div>
        {views.map(({ id, Component }) => (
          // hide the exit panel so two previews do not take up space during a tab switch
          <TabsContent key={id} value={id} className="data-ending-style:hidden">
            <MockSurface
              spec={spec}
              className="bg-mock-page overflow-hidden rounded-xl border"
            >
              <Component />
            </MockSurface>
          </TabsContent>
        ))}
      </Tabs>

      <section>
        <h2 className="headline text-xl md:text-2xl">
          {spec.name} profile picture sizes
        </h2>
        <p className="text-muted-foreground mt-2 mb-4 max-w-[62ch] text-pretty">
          Actual size on desktop
        </p>
        <SizeStrip spec={spec} />
      </section>
    </div>
  );
}
