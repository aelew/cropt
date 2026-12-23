import type { CSSProperties } from 'react';

import { Avatar } from '@/components/avatar';
import { DimensionLine } from './dimension-line';
import { MockSurface } from './mock';
import type { PlatformSpec } from './types';

interface SizeStripProps {
  spec: PlatformSpec;
}

/** Every distinct size a platform uses, each over a line that measures it. */
export function SizeStrip({ spec }: SizeStripProps) {
  const sizes = distinctSizes(spec);

  return (
    <MockSurface
      spec={spec}
      className="rounded-xl border px-4 py-6 font-sans! md:px-8 md:py-8"
    >
      <ul
        className="flex flex-wrap items-start gap-x-7 gap-y-8 @2xl:justify-between"
        style={{ '--tallest': `${sizes[0].size}px` } as CSSProperties}
      >
        {sizes.map(({ size, labels }) => (
          <li key={size}>
            {/* shared height keeps avatars level, however many labels follow */}
            <div className="flex items-end @2xl:h-(--tallest)">
              <Avatar size={size} />
            </div>
            <DimensionLine size={size} className="border-mock-dim my-2" />
            <p className="text-xs leading-snug">
              <span className="block text-sm font-semibold tabular-nums">
                {size} px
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
  const labelsBySize = new Map<number, Array<string>>();

  for (const { label, size } of Object.values(avatars)) {
    labelsBySize.set(size, [...(labelsBySize.get(size) ?? []), label]);
  }

  return [...labelsBySize]
    .map(([size, labels]) => ({ size, labels }))
    .sort((a, b) => b.size - a.size);
}
