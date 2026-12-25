import { useLayoutEffect, useRef } from 'react';

import { useStudio } from '@/features/studio/studio-context';
import { usePixelRatio } from '@/lib/media';

export type AvatarShape = 'circle' | 'rounded-square';

interface AvatarProps {
  size: number;
  height?: number;
  shape?: AvatarShape;
  priority?: boolean;
}

export function Avatar({
  size,
  height = size,
  shape = 'circle',
  priority
}: AvatarProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { painter, hasPhoto } = useStudio();
  const pixelRatio = usePixelRatio();

  useLayoutEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const pixels = Math.round(Math.max(size, height) * pixelRatio);

    canvas.width = pixels;
    canvas.height = pixels;

    return painter.attach(canvas);
  }, [painter, hasPhoto, size, height, pixelRatio]);

  return (
    <span
      data-avatar={size}
      className="block shrink-0 overflow-hidden"
      style={
        height === size
          ? {
              width: size,
              height: size,
              borderRadius: shape === 'circle' ? '50%' : size * 0.1
            }
          : {
              width: size,
              maxWidth: '100%',
              aspectRatio: `${size} / ${height}`,
              borderRadius: '0 0 24px 24px'
            }
      }
    >
      {hasPhoto ? (
        <canvas
          ref={canvasRef}
          className="block size-full bg-(--avatar-backing) object-cover"
        />
      ) : (
        // the browser offers dragged images as files, so a drop would open them
        <img
          src="/sample-avatar.svg"
          fetchPriority={priority ? 'high' : undefined}
          alt=""
          draggable={false}
          width={size}
          height={size}
          className="block size-full object-cover"
        />
      )}
    </span>
  );
}
