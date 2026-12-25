import { Link, Outlet, useMatches } from '@tanstack/react-router';
import * as Cropper from '@zriz/react/cropper';
import { ArrowLeftRightIcon, ScanIcon } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { TooltipProvider } from '@/components/ui/tooltip';
import { CropControls } from '@/features/studio/crop-controls';
import { DeviceNote } from '@/features/studio/device-note';
import { EmptyMat } from '@/features/studio/empty-mat';
import { ErrorAlert } from '@/features/studio/error-alert';
import { useStudio } from '@/features/studio/studio-context';
import { cn } from '@/lib/utils';
import { cornerRadius } from './export-image';
import { ExportSettings } from './export-settings';
import { hasRatio, shapeAt, shapes } from './shapes';

const ratios = [
  [1, 1],
  [4, 3],
  [3, 2],
  [16, 9],
  [4, 5],
  [9, 16]
] as const;

export function CropPage() {
  const { hasPhoto, error, isLoading } = useStudio();
  const shape = useMatches({
    select: (matches) => shapeAt(matches.at(-1)?.pathname ?? '/') ?? 'circle'
  });
  const [radius, setRadius] = useState(8);
  const rounding = cornerRadius(shape, radius);

  return (
    <>
      <Outlet />
      <div aria-hidden className="studio-ruler mb-6 md:mb-8" />
      <div className="grid items-start gap-5 md:grid-cols-[minmax(0,1fr)_19rem] lg:gap-9">
        <div className="min-w-0 md:sticky md:top-20">
          <section
            aria-label="Crop image"
            className="bg-card rounded-2xl border shadow-sm"
          >
            <TooltipProvider delay={400}>
              <Cropper.Viewport
                wheel="zoom"
                rotateGesture={false}
                className={cn(
                  'cutting-mat relative h-[clamp(17rem,44svh,32rem)] rounded-2xl p-6 md:h-[clamp(20rem,100svh-24rem,40rem)]',
                  !hasPhoto && 'cursor-default! touch-auto!'
                )}
              >
                <Cropper.Image alt="" />
                <Cropper.Area
                  aria-label="Crop area"
                  style={{ borderRadius: rounding + '%' }}
                  className="data-visible:shadow-[0_0_0_100vmax_var(--zriz-scrim)] data-visible:ring-1 data-visible:ring-blue-500"
                >
                  <Cropper.Grid className="overflow-hidden rounded-[inherit]" />
                  {shape === 'freeform' &&
                    (
                      [
                        'left',
                        'right',
                        'top',
                        'bottom',
                        'top-left',
                        'top-right',
                        'bottom-left',
                        'bottom-right'
                      ] as const
                    ).map((position) => (
                      <Cropper.Handle key={position} position={position} />
                    ))}
                </Cropper.Area>
                {!hasPhoto && <EmptyMat />}
              </Cropper.Viewport>
              {error && (
                <div className="p-3">
                  <ErrorAlert>{error}</ErrorAlert>
                </div>
              )}
              {hasPhoto && (
                <div inert={isLoading} className="mx-auto max-w-lg px-4 py-3">
                  <CropControls />
                </div>
              )}
            </TooltipProvider>
          </section>
          <div className="mt-4">
            <DeviceNote />
          </div>
        </div>
        <aside
          aria-label="Crop settings"
          className="bg-card grid min-w-0 gap-5 rounded-2xl border p-4 text-sm shadow-sm"
        >
          <nav aria-label="Crop shape" className="grid grid-cols-3 gap-2">
            {shapes.map(({ id, path, label }) => (
              <Link
                key={id}
                to={path}
                resetScroll={false}
                aria-current={shape === id ? 'page' : undefined}
                className={cn(
                  'flex flex-col items-center gap-2 rounded-lg border py-3 text-xs font-medium',
                  shape === id
                    ? 'border-blue-500 bg-blue-500/10 text-blue-700 dark:text-blue-300'
                    : 'hover:bg-muted'
                )}
              >
                {id === 'freeform' ? (
                  <ScanIcon className="size-5" />
                ) : (
                  <span
                    aria-hidden
                    className={cn(
                      'h-5 border-2 border-current',
                      hasRatio(id) ? 'w-7' : 'w-5'
                    )}
                    style={{ borderRadius: cornerRadius(id, 25) + '%' }}
                  />
                )}
                {label}
              </Link>
            ))}
          </nav>
          {hasRatio(shape) && <RatioPicker />}
          {shape === 'rounded-square' && (
            <label className="grid gap-2">
              <span className="flex justify-between">
                Corner radius <span className="font-mono">{radius}%</span>
              </span>
              <input
                type="range"
                min={0}
                max={50}
                value={radius}
                onChange={(event) => setRadius(event.target.valueAsNumber)}
              />
            </label>
          )}
          <ExportSettings shape={shape} radius={radius} />
        </aside>
      </div>
    </>
  );
}

function RatioPicker() {
  const { ratio, setRatio } = useStudio();
  const [width, height] = ratio;
  const [custom, setCustom] = useState(false);
  const value = width + ':' + height;
  const preset = ratios.some(([w, h]) => w === width && h === height);

  return (
    <fieldset className="grid gap-2">
      <legend className="mb-2 font-medium">Aspect ratio</legend>
      <div className="flex gap-2">
        <select
          aria-label="Aspect ratio"
          className="bg-background h-10 flex-1 rounded-lg border px-3"
          value={custom ? 'custom' : value}
          onChange={(event) => {
            const next = event.target.value;
            setCustom(next === 'custom');
            if (next !== 'custom') {
              const [w, h] = next.split(':').map(Number);
              setRatio([w, h]);
            }
          }}
        >
          {ratios.map((pair) => (
            <option key={pair.join(':')}>{pair.join(':')}</option>
          ))}
          {!preset && <option>{value}</option>}
          <option value="custom">Custom</option>
        </select>
        <Button
          variant="outline"
          size="icon"
          className="size-10"
          aria-label="Swap width and height"
          onClick={() => setRatio([height, width])}
        >
          <ArrowLeftRightIcon />
        </Button>
      </div>
      {custom && (
        <div className="flex items-center gap-2">
          {ratio.map((part, index) => (
            <input
              key={index}
              aria-label={index ? 'Ratio height' : 'Ratio width'}
              className="h-10 w-full min-w-0 rounded-lg border px-3"
              type="number"
              min="1"
              max="9999"
              value={part || ''}
              onChange={(event) => {
                const next = Math.trunc(
                  Math.min(9999, Math.max(0, Number(event.target.value)))
                );
                setRatio(index ? [width, next] : [next, height]);
              }}
              onBlur={() => {
                if (!part) setRatio([width || 1, height || 1]);
              }}
            />
          ))}
        </div>
      )}
    </fieldset>
  );
}
