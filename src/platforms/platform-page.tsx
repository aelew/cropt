import { useState } from 'react';

import { SegmentedControl } from '@/components/segmented-control';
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
    <>
      <h1 className="text-3xl font-semibold tracking-tight">
        {spec.name} profile picture preview
      </h1>
      <p className="text-graphite mt-2 max-w-prose">{spec.intro}</p>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <SegmentedControl
          label={`${spec.name} preview`}
          options={views}
          value={viewId}
          onChange={setViewId}
        />
        <SchemeToggle />
      </div>
      <MockSurface spec={spec} className="mt-3 min-h-96 rounded-2xl p-4 sm:p-8">
        <Component />
      </MockSurface>

      <h2 className="mt-12 text-xl font-semibold">Every size it appears at</h2>
      <p className="text-graphite mt-1 mb-4 max-w-prose">
        Shown at 100%, in the CSS pixels {spec.name} uses on desktop web.
      </p>
      <SizeStrip spec={spec} />

      <h2 className="mt-12 text-xl font-semibold">What to upload</h2>
      <p className="text-graphite mt-1 max-w-prose">{spec.upload.guidance}</p>
    </>
  );
}
