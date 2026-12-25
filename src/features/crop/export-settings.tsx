import { useMutation } from '@tanstack/react-query';
import { imageOf } from '@zriz/core/dom';
import {
  CropperContext,
  useCropperFrame,
  useCropperValue,
  useZoom
} from '@zriz/react';
import { DownloadIcon } from 'lucide-react';
import { use, useLayoutEffect, useRef, useState } from 'react';

import { Button } from '@/components/ui/button';
import { ErrorAlert } from '@/features/studio/error-alert';
import { useStudio } from '@/features/studio/studio-context';
import { cornerRadius, downloadCrop, outputSize } from './export-image';
import type { formats, Shape } from './export-image';

const field = 'h-10 w-full min-w-0 rounded-lg border bg-background px-3';
const labels = ['PNG', 'JPG', 'WebP'] as const;

export function ExportSettings({
  shape,
  radius
}: {
  shape: Shape;
  radius: number;
}) {
  const { hasPhoto, isLoading } = useStudio();
  const cropper = use(CropperContext);
  const [format, setFormat] = useState<keyof typeof formats>('PNG');
  const [quality, setQuality] = useState(92);
  const [fill, setFill] = useState('transparent');
  const [color, setColor] = useState('#3399ff');
  const [size, setSize] = useState('original');
  const [custom, setCustom] = useState('1024');
  const edge =
    size === 'original' ? null : Number(size === 'custom' ? custom : size);
  const invalid = edge !== null && (!Number.isInteger(edge) || edge < 1);
  const selected =
    format === 'JPG' && fill === 'transparent' ? '#ffffff' : fill;
  const background =
    selected === 'transparent'
      ? null
      : selected === 'custom'
        ? color
        : selected;
  const { mutate, isPending, isError } = useMutation({
    networkMode: 'always',
    mutationFn: async () => {
      if (cropper)
        await downloadCrop(cropper, {
          shape,
          radius,
          background,
          format,
          quality,
          edge
        });
    }
  });

  return (
    <>
      <div className="grid gap-2 border-t pt-4">
        <label className="grid gap-2 font-medium">
          Output size
          <select
            className={field}
            value={size}
            onChange={(event) => setSize(event.target.value)}
          >
            <option value="original">Original crop size</option>
            {[256, 512, 1024, 2048].map((px) => (
              <option key={px} value={px}>
                {px} px long edge
              </option>
            ))}
            <option value="custom">Custom long edge</option>
          </select>
        </label>
        {size === 'custom' && (
          <label className="flex items-center gap-2">
            <input
              aria-label="Longest side in pixels"
              type="number"
              min={1}
              className={field}
              value={custom}
              onChange={(event) => setCustom(event.target.value)}
            />{' '}
            px
          </label>
        )}
        {invalid && <span role="alert">Enter a positive whole number.</span>}
      </div>
      <div className="grid grid-cols-[5.5rem_1fr] gap-3">
        <label className="grid gap-2 font-medium">
          Format
          <select
            className={field}
            value={format}
            onChange={(event) => setFormat(labels[event.target.selectedIndex])}
          >
            {labels.map((label) => (
              <option key={label}>{label}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 font-medium">
          Background
          <select
            className={field}
            value={selected}
            onChange={(event) => setFill(event.target.value)}
          >
            {format !== 'JPG' && (
              <option value="transparent">Transparent</option>
            )}
            <option value="#ffffff">White</option>
            <option value="#000000">Black</option>
            <option value="custom">Custom color</option>
          </select>
        </label>
      </div>
      {selected === 'custom' && (
        <label className="flex items-center gap-3">
          <input
            aria-label="Background color"
            type="color"
            className="h-9 w-12 cursor-pointer"
            value={color}
            onChange={(event) => setColor(event.target.value)}
          />
          <span className="font-mono">{color}</span>
        </label>
      )}
      {format !== 'PNG' && (
        <label className="grid gap-2">
          <span className="flex justify-between">
            Quality <span className="font-mono">{quality}%</span>
          </span>
          <input
            type="range"
            min={1}
            max={100}
            value={quality}
            onChange={(event) => setQuality(event.target.valueAsNumber)}
          />
        </label>
      )}
      {hasPhoto && (
        <OutputPreview
          edge={edge}
          background={background}
          rounding={cornerRadius(shape, radius)}
        />
      )}
      {isError && (
        <ErrorAlert>
          Couldn’t save this image. Try a smaller size or PNG.
        </ErrorAlert>
      )}
      <Button
        className="h-11"
        disabled={!hasPhoto || isLoading || isPending || invalid}
        onClick={() => mutate()}
      >
        <DownloadIcon />
        {isPending ? 'Saving…' : 'Download ' + format}
      </Button>
    </>
  );
}

function OutputPreview({
  edge,
  background,
  rounding
}: {
  edge: number | null;
  background: string | null;
  rounding: number;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const cropper = use(CropperContext);
  useZoom();
  useCropperValue();

  function paint() {
    const target = canvas.current;
    const image = cropper && imageOf(cropper);
    const plan = cropper?.getPixelCrop();
    if (!target || !image || !plan) return;

    const { width, height } = outputSize(plan.width, plan.height, 120);
    target.width = width;
    target.height = height;
    const context = target.getContext('2d');
    if (!context) return;

    context.scale(width / plan.width, height / plan.height);
    context.transform(...plan.forward);
    context.drawImage(image.preview, 0, 0, image.width, image.height);
  }

  useCropperFrame(paint);
  useLayoutEffect(paint);
  const crop = cropper?.getPixelCrop();
  if (!crop) return null;

  const { width, height } = outputSize(crop.width, crop.height, edge);
  return (
    <div className="flex items-center gap-3">
      <div className="grid size-16 place-items-center rounded-lg bg-[repeating-conic-gradient(#ccc_0_25%,#fff_0_50%)] bg-size-[12px_12px]">
        <div style={{ background: background ?? undefined }}>
          <canvas
            ref={canvas}
            aria-label="Export preview"
            className="block max-h-16 max-w-16"
            style={{ borderRadius: rounding + '%' }}
          />
        </div>
      </div>
      <div>
        <p className="font-mono">
          {width} × {height} px
        </p>
        {edge && edge > Math.max(width, height) ? (
          <p className="text-muted-foreground text-xs">Limited by crop size</p>
        ) : null}
      </div>
    </div>
  );
}
