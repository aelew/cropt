import { cornerRadius } from './export-image';
import type { Shape } from './export-image';
import { hasRatio } from './shapes';

const photo = { width: 160, height: 54 };
const steps = 4;

export function ShapeDiagram({ shape }: { shape: Shape }) {
  const wide = hasRatio(shape) || shape === 'freeform';
  const crop = { width: wide ? 56 : 32, height: 32 };
  const rounding = cornerRadius(shape, 25) / 100;

  function frame(progress: number) {
    const width = photo.width + (crop.width - photo.width) * progress;
    const height = photo.height + (crop.height - photo.height) * progress;

    return {
      x: 84 - width / 2,
      y: 32 - height / 2,
      width,
      height,
      rx: width * rounding * progress,
      ry: height * rounding * progress
    };
  }

  return (
    <svg
      aria-hidden
      viewBox="0 0 168 64"
      fill="none"
      stroke="currentColor"
      className="text-muted-foreground hidden w-42 shrink-0 md:block"
    >
      {Array.from({ length: steps }, (_, step) => (
        <rect
          key={step}
          {...frame(step / steps)}
          strokeOpacity={step === 0 ? 0.8 : 0.32}
        />
      ))}
      <rect
        {...frame(1)}
        className="fill-blue-500/10 stroke-blue-500"
        strokeWidth="1.5"
      />
      <path d="M79 32h10M84 27v10" className="stroke-blue-500" />
      <Handles {...photo} />
      {shape === 'freeform' && (
        <Handles {...crop} className="stroke-blue-500" />
      )}
    </svg>
  );
}

interface HandlesProps {
  width: number;
  height: number;
  className?: string;
}

function Handles({ width, height, className }: HandlesProps) {
  const left = 82 - width / 2;
  const top = 30 - height / 2;

  return (
    <g className={className}>
      {[left, left + width].map((x) =>
        [top, top + height].map((y) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width="4"
            height="4"
            className="fill-background"
          />
        ))
      )}
    </g>
  );
}
