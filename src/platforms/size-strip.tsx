import { Avatar } from '@/components/avatar';
import { MockSurface } from './mock';
import type { PlatformSpec } from './types';

interface SizeStripProps {
  spec: PlatformSpec;
}

/** Every distinct size a platform uses, side by side on its own page color. */
export function SizeStrip({ spec }: SizeStripProps) {
  const sizes = distinctSizes(spec);
  const tallest = sizes[0].size;

  return (
    <MockSurface spec={spec} className="overflow-x-auto p-4 md:p-6">
      <ul className="flex w-max gap-5 md:gap-7">
        {sizes.map(({ size, labels }) => (
          <li key={size}>
            {/* shared height puts every avatar on one baseline */}
            <div className="flex items-end" style={{ height: tallest }}>
              <Avatar size={size} />
            </div>
            <p className="mt-3 text-xs leading-snug">
              <span className="block font-semibold tabular-nums">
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
