import { Avatar } from '@/components/avatar';
import { MockSurface } from './mock';
import type { PlatformSpec } from './types';

interface SizeStripProps {
  spec: PlatformSpec;
}

/** Every distinct size a platform uses, each over a line that measures it. */
export function SizeStrip({ spec }: SizeStripProps) {
  return (
    <MockSurface
      spec={spec}
      className="rounded-xl border px-4 py-6 font-sans! md:px-8 md:py-8"
    >
      <ul className="flex flex-wrap items-start gap-x-7 gap-y-8 @2xl:justify-between">
        {distinctSizes(spec).map(({ size, labels }) => (
          <li key={size} className="flex flex-col @2xl:self-end">
            <Avatar size={size} />
            <DimensionLine size={size} />
            {/* fixed height keeps avatars level when some sizes have more labels */}
            <p className="text-xs leading-snug @2xl:min-h-16">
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

function DimensionLine({ size }: { size: number }) {
  return (
    <span
      aria-hidden
      style={{ width: size }}
      className="border-mock-dim relative my-2.5 block h-2 border-x before:absolute before:inset-x-0 before:top-1/2 before:border-t before:border-inherit"
    />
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
