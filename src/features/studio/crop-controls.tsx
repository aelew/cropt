import { useZoom } from '@zriz/react';
import type { CommitDetails, CropValue } from '@zriz/react';
import * as Cropper from '@zriz/react/cropper';
import {
  CaretsToAxisDashedHorizontalIcon,
  CaretsToAxisDashedVerticalIcon,
  MinusIcon,
  PlusIcon,
  RotateCcwIcon,
  RotateCwIcon
} from 'lucide-react';
import type { ReactElement } from 'react';

import { buttonVariants } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip';

const iconButton = buttonVariants({
  variant: 'ghost',
  size: 'icon',
  className: 'max-md:size-11'
});

const formatAngle = (angle: number) => {
  const rounded = Math.round(angle * 10) / 10;

  // avoids "-0°" near level
  return `${rounded === 0 ? 0 : rounded}°`;
};

export function CropControls() {
  return (
    <TooltipProvider delay={400}>
      <div className="flex flex-col gap-3 max-md:gap-1">
        <ZoomControl />
        <div className="-mx-2 flex items-center">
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
          <Cropper.Reset
            className={buttonVariants({
              variant: 'ghost',
              className: 'ml-auto max-md:h-11'
            })}
          >
            Reset crop
          </Cropper.Reset>
        </div>
        <div className="max-md:flex max-md:items-center max-md:gap-4">
          <div className="flex items-baseline justify-between text-sm max-md:flex-col max-md:text-xs">
            <span className="font-medium">Straighten</span>
            <Cropper.DialValue
              format={formatAngle}
              className="text-muted-foreground tabular-nums"
            />
          </div>
          <Cropper.Dial
            aria-label="Straighten"
            className="mt-4 max-md:mt-0 max-md:h-11! max-md:min-w-0 max-md:flex-1"
          >
            <Cropper.DialTicks />
          </Cropper.Dial>
        </div>
        <Cropper.Instructions>
          Drag the photo to move it. Arrow keys move the crop, plus and minus
          zoom, and 0 resets.
        </Cropper.Instructions>
        <Cropper.Announcer announce={announceTurn} />
      </div>
    </TooltipProvider>
  );
}

interface WithTooltipProps {
  label: string;
  children: ReactElement;
}

function WithTooltip({ label, children }: WithTooltipProps) {
  return (
    <Tooltip>
      <TooltipTrigger aria-label={label} render={children} />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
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

  // null means no announcement because sliders announce their own values
  if (value.mirrored !== previous.mirrored) {
    return value.quarterTurns === previous.quarterTurns
      ? 'Flipped horizontally'
      : 'Flipped vertically';
  }

  return value.quarterTurns === previous.quarterTurns
    ? null
    : 'Turned 90 degrees';
}
