import { useCropperState, useZoom } from '@zriz/react';
import type { CommitDetails, CropValue } from '@zriz/react';
import * as Cropper from '@zriz/react/cropper';
import {
  CaretsToAxisDashedHorizontalIcon,
  CaretsToAxisDashedVerticalIcon,
  ImageUpIcon,
  MinusIcon,
  PlusIcon,
  RotateCcwIcon,
  RotateCcwSquareIcon,
  RotateCwSquareIcon
} from 'lucide-react';

import { buttonVariants } from '@/components/ui/button';
import { PhotoPicker } from './photo-picker';
import { WithTooltip } from './with-tooltip';

const iconButton = buttonVariants({
  variant: 'ghost',
  size: 'icon',
  className: 'max-md:size-11'
});

const toolButton = buttonVariants({
  variant: 'ghost',
  size: 'icon',
  className: 'h-10 w-full flex-col gap-1 text-[10px] leading-none max-md:h-11'
});

const formatAngle = (angle: number) => `${Math.round(angle * 10) / 10}°`;

export function CropControls() {
  const pristine = useCropperState((state) => state.pristine);

  return (
    <div className="flex flex-col gap-1">
      <div className="bg-muted [&_:is(button,label):hover]:bg-card grid grid-cols-6 rounded-xl p-1">
        <WithTooltip label="Replace photo">
          <PhotoPicker variant="ghost" size="icon" className={toolButton}>
            <ImageUpIcon />
            replace
          </PhotoPicker>
        </WithTooltip>
        <WithTooltip label="Rotate left">
          <Cropper.Rotate className={toolButton}>
            <RotateCcwSquareIcon />
            left
          </Cropper.Rotate>
        </WithTooltip>
        <WithTooltip label="Rotate right">
          <Cropper.Rotate direction="cw" className={toolButton}>
            <RotateCwSquareIcon />
            right
          </Cropper.Rotate>
        </WithTooltip>
        <WithTooltip label="Flip horizontally">
          <Cropper.Flip className={toolButton}>
            <CaretsToAxisDashedVerticalIcon />h flip
          </Cropper.Flip>
        </WithTooltip>
        <WithTooltip label="Flip vertically">
          <Cropper.Flip axis="y" className={toolButton}>
            <CaretsToAxisDashedHorizontalIcon />v flip
          </Cropper.Flip>
        </WithTooltip>
        <WithTooltip label="Reset crop">
          <Cropper.Reset
            hidden={false}
            disabled={pristine}
            className={toolButton}
          >
            <RotateCcwIcon />
            reset
          </Cropper.Reset>
        </WithTooltip>
      </div>
      <ZoomControl />
      <div className="flex items-center gap-2 text-xs">
        <span className="font-medium">straighten</span>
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
    // zriz stores a flip as mirror plus turns, so the direction depends on both
    return (value.quarterTurns + previous.quarterTurns) % 4 === 0
      ? 'Flipped horizontally'
      : 'Flipped vertically';
  }

  // null means no announcement because sliders announce their own values
  return value.quarterTurns === previous.quarterTurns
    ? null
    : 'Turned 90 degrees';
}
