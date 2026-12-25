import type { CSSProperties } from 'react';

import { Avatar } from '@/components/avatar';
import { DimensionLine } from './dimension-line';
import { MockSurface } from './mock';
import type { PlatformSpec } from './types';

interface SizeStripProps {
  spec: PlatformSpec;
}

export function SizeStrip({ spec }: SizeStripProps) {
  const sizes = distinctSizes(spec);

  return (
    <MockSurface
      spec={spec}
      className="overflow-x-auto rounded-xl border px-4 py-6 font-sans! md:px-8 md:py-8"
    >
      <ul
        className="flex flex-wrap items-start gap-x-7 gap-y-8 @2xl:justify-between"
        style={
          {
            '--tallest': `${sizes[0].height ?? sizes[0].size}px`
          } as CSSProperties
        }
      >
        {sizes.map(({ size, height, labels }) => (
          <li key={size} className="flex flex-col items-center text-center">
            <div className="flex items-end @2xl:h-(--tallest)">
              <Avatar size={size} height={height} />
            </div>
            <DimensionLine size={size} className="border-mock-dim my-2" />
            <p className="text-xs leading-snug">
              <span className="mb-1 block font-mono tabular-nums">
                {size}
                {height && ` × ${height}`} px
              </span>
              {labels.map((label) => (
                <span key={label} className="text-mock-dim block">
                  {label}
                </span>
              ))}
            </p>
          </li>
        ))}
      </ul>
    </MockSurface>
  );
}

function distinctSizes({ avatars }: PlatformSpec) {
  const labelsBySize = new Map<
    number,
    { size: number; height?: number; labels: Array<string> }
  >();

  for (const { label, size, height } of Object.values(avatars)) {
    labelsBySize.set(size, {
      size,
      height,
      labels: [...(labelsBySize.get(size)?.labels ?? []), label]
    });
  }

  return [...labelsBySize.values()].sort((a, b) => b.size - a.size);
}
