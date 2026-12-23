import { cn } from '@/lib/utils';

interface DimensionLineProps {
  /** Measured length in CSS pixels, drawn at that same length. */
  size: number;
  className?: string;
}

export function DimensionLine({ size, className }: DimensionLineProps) {
  return (
    <span
      aria-hidden
      style={{ width: size }}
      className={cn(
        'relative block h-2 shrink-0 border-x before:absolute before:inset-x-0 before:top-1/2 before:border-t before:border-inherit',
        className
      )}
    />
  );
}
