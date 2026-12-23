import { useState } from 'react';

import { OptionToggle } from '@/components/option-toggle';
import { Card } from '@/components/ui/card';
import { MockSurface } from './mock';
import { SchemeToggle } from './scheme-toggle';
import { SizeStrip } from './size-strip';
import type { PlatformSpec, PreviewView } from './types';

interface PlatformPageProps {
  spec: PlatformSpec;
  views: Array<PreviewView>;
}

export function PlatformPage({ spec, views }: PlatformPageProps) {
  const [viewId, setViewId] = useState(views[0].id);
  const { Component } = views.find(({ id }) => id === viewId) ?? views[0];

  return (
    <div className="flex flex-col gap-10 md:gap-12">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-balance md:text-3xl">
          {spec.name} profile picture preview
        </h1>
        <p className="text-muted-foreground mt-2 max-w-prose text-pretty">
          {spec.intro}
        </p>

        <Card className="mt-6 gap-0 py-0">
          <div className="flex items-center border-b">
            <div className="min-w-0 flex-1 [scrollbar-width:none] overflow-x-auto p-2">
              <OptionToggle
                label={`${spec.name} preview`}
                options={views}
                value={viewId}
                onChange={setViewId}
              />
            </div>
            <div className="border-l p-2">
              <SchemeToggle />
            </div>
          </div>
          <MockSurface spec={spec} className="min-h-96 p-4 md:p-8">
            <Component />
          </MockSurface>
        </Card>
      </div>

      <section>
        <h2 className="text-lg font-semibold md:text-xl">
          Every size it appears at
        </h2>
        <p className="text-muted-foreground mt-1 mb-4 max-w-prose text-pretty">
          Shown at 100%, in the CSS pixels {spec.name} uses on desktop web.
        </p>
        <Card className="py-0">
          <SizeStrip spec={spec} />
        </Card>
      </section>

      <section>
        <h2 className="text-lg font-semibold md:text-xl">What to upload</h2>
        <p className="text-muted-foreground mt-1 max-w-prose text-pretty">
          {spec.upload.guidance}
        </p>
      </section>
    </div>
  );
}
