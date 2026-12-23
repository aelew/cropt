import { useZoom } from '@zriz/react';
import type { CommitDetails, CropValue } from '@zriz/react';
import * as Cropper from '@zriz/react/cropper';
import {
  CaretsToAxisDashedHorizontal,
  CaretsToAxisDashedVertical,
  Minus,
  Plus,
  RotateCcw,
  RotateCw
} from 'lucide-react';

const iconButton =
  'grid size-10 place-items-center rounded-lg text-ink transition-colors hover:bg-table aria-disabled:opacity-35';

const formatAngle = (angle: number) => {
  const rounded = Math.round(angle * 10) / 10;

  // avoids "-0°" near level
  return `${rounded === 0 ? 0 : rounded}°`;
};

export function CropControls() {
  return (
    <div className="space-y-4">
      <div>
        <div className="flex items-baseline justify-between text-sm">
          <span className="font-medium">Straighten</span>
          <Cropper.DialValue
            format={formatAngle}
            className="text-graphite tabular-nums"
          />
        </div>
        <Cropper.Dial aria-label="Straighten" className="mt-4">
          <Cropper.DialTicks />
        </Cropper.Dial>
      </div>
      <ZoomControl />
      <div className="flex items-center gap-1">
        <Cropper.Rotate aria-label="Rotate left" className={iconButton}>
          <RotateCcw size={18} aria-hidden />
        </Cropper.Rotate>
        <Cropper.Rotate
          direction="cw"
          aria-label="Rotate right"
          className={iconButton}
        >
          <RotateCw size={18} aria-hidden />
        </Cropper.Rotate>
        <Cropper.Flip aria-label="Flip horizontally" className={iconButton}>
          <CaretsToAxisDashedVertical size={18} aria-hidden />
        </Cropper.Flip>
        <Cropper.Flip
          axis="y"
          aria-label="Flip vertically"
          className={iconButton}
        >
          <CaretsToAxisDashedHorizontal size={18} aria-hidden />
        </Cropper.Flip>
        <Cropper.Reset className="hover:bg-table ml-auto h-10 rounded-lg px-3 text-sm font-medium transition-colors">
          Reset crop
        </Cropper.Reset>
      </div>
      <Cropper.Instructions>
        Drag the photo to move it. Arrow keys move the crop, plus and minus
        zoom, and 0 resets.
      </Cropper.Instructions>
      <Cropper.Announcer announce={announceTurn} />
    </div>
  );
}

function ZoomControl() {
  const zoom = useZoom();

  return (
    <div className="flex items-center gap-2">
      <Cropper.ZoomStep
        factor={0.8}
        aria-label="Zoom out"
        aria-disabled={zoom.value <= zoom.min || undefined}
        className={iconButton}
      >
        <Minus size={18} aria-hidden />
      </Cropper.ZoomStep>
      <Cropper.Zoom aria-label="Zoom" className="zoom-track h-10 flex-1">
        <Cropper.ZoomThumb className="zoom-thumb" />
      </Cropper.Zoom>
      <Cropper.ZoomStep
        factor={1.25}
        aria-label="Zoom in"
        aria-disabled={zoom.value >= zoom.max || undefined}
        className={iconButton}
      >
        <Plus size={18} aria-hidden />
      </Cropper.ZoomStep>
    </div>
  );
}

function announceTurn(value: CropValue, { previous, reason }: CommitDetails) {
  if (reason === 'reset') {
    return 'Crop reset';
  }

  // null keeps announcer silent, since sliders speak their own values
  if (value.mirrored !== previous.mirrored) {
    return value.quarterTurns === previous.quarterTurns
      ? 'Flipped horizontally'
      : 'Flipped vertically';
  }

  return value.quarterTurns === previous.quarterTurns
    ? null
    : 'Turned 90 degrees';
}
