import { useCropperState, useZoom } from '@zriz/react';
import type { CommitDetails, CropValue } from '@zriz/react';
import * as Cropper from '@zriz/react/cropper';
import {
  CaretsToAxisDashedHorizontalIcon,
  CaretsToAxisDashedVerticalIcon,
  HistoryIcon,
  ImagePlusIcon,
  MinusIcon,
  PlusIcon,
  RotateCcwIcon,
  RotateCwIcon
} from 'lucide-react';

import { buttonVariants } from '@/components/ui/button';
import { PhotoPicker } from './photo-picker';
import { WithTooltip } from './with-tooltip';

const iconButton = buttonVariants({
  variant: 'ghost',
  size: 'icon',
  className: 'max-md:size-11'
});

const formatAngle = (angle: number) => `${Math.round(angle * 10) / 10}°`;

export function CropControls() {
  const pristine = useCropperState((state) => state.pristine);

  return (
    <div className="flex flex-col gap-1">
      <div className="bg-muted [&_button:hover]:bg-card flex items-center justify-evenly rounded-xl p-1">
        <WithTooltip label="Replace photo">
          <PhotoPicker variant="ghost" size="icon" className="max-md:size-11">
            <ImagePlusIcon />
          </PhotoPicker>
        </WithTooltip>
        <span className="bg-foreground/15 h-4 w-px" />
        <WithTooltip label="Rotate left">
          <Cropper.Rotate className={iconButton}>
            <RotateCcwIcon />
          </Cropper.Rotate>
        </WithTooltip>
        <WithTooltip label="Rotate right">
          <Cropper.Rotate direction="cw" className={iconButton}>
            <RotateCwIcon />
          </Cropper.Rotate>
        </WithTooltip>
        <WithTooltip label="Flip horizontally">
          <Cropper.Flip className={iconButton}>
            <CaretsToAxisDashedVerticalIcon />
          </Cropper.Flip>
        </WithTooltip>
        <WithTooltip label="Flip vertically">
          <Cropper.Flip axis="y" className={iconButton}>
            <CaretsToAxisDashedHorizontalIcon />
          </Cropper.Flip>
        </WithTooltip>
        <span className="bg-foreground/15 h-4 w-px" />
        <WithTooltip label="Reset crop">
          <Cropper.Reset
            hidden={false}
            disabled={pristine}
            className={iconButton}
          >
            <HistoryIcon />
          </Cropper.Reset>
        </WithTooltip>
      </div>
      <ZoomControl />
      <div className="flex items-center gap-2 text-xs">
        <span className="font-medium">Straighten</span>
        <Cropper.Dial aria-label="Straighten" className="min-w-0 flex-1">
          <Cropper.DialTicks className="translate-y-[15px]" />
        </Cropper.Dial>
        <Cropper.DialValue
          format={formatAngle}
          className="text-muted-foreground w-11 text-right font-mono"
        />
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
    <div className="-mx-2 flex items-center gap-3">
      <Cropper.ZoomStep
        factor={0.8}
        aria-label="Zoom out"
        aria-disabled={zoom.value <= zoom.min || undefined}
        className={iconButton}
      >
        <MinusIcon />
      </Cropper.ZoomStep>
      <Cropper.Zoom
        aria-label="Zoom"
        className="zoom-track h-9 flex-1 max-md:h-11"
      >
        <Cropper.ZoomThumb className="zoom-thumb" />
      </Cropper.Zoom>
      <Cropper.ZoomStep
        factor={1.25}
        aria-label="Zoom in"
        aria-disabled={zoom.value >= zoom.max || undefined}
        className={iconButton}
      >
        <PlusIcon />
      </Cropper.ZoomStep>
    </div>
  );
}

function announceTurn(value: CropValue, { previous, reason }: CommitDetails) {
  if (reason === 'reset') {
    return 'Crop reset';
  }

  if (value.mirrored !== previous.mirrored) {
    // Zriz stores a flip as mirror plus turns, so the direction depends on both
    return (value.quarterTurns + previous.quarterTurns) % 4 === 0
      ? 'Flipped horizontally'
      : 'Flipped vertically';
  }

  // null means no announcement because sliders announce their own values
  return value.quarterTurns === previous.quarterTurns
    ? null
    : 'Turned 90 degrees';
}
