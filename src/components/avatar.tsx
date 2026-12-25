import { useLayoutEffect, useRef } from 'react';

import { useStudio } from '@/features/studio/studio-context';
import { usePixelRatio } from '@/lib/media';

export type AvatarShape = 'circle' | 'rounded-square';

interface AvatarProps {
  size: number;
  shape?: AvatarShape;
}

export function Avatar({ size, shape = 'circle' }: AvatarProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { painter, hasPhoto } = useStudio();
  const pixelRatio = usePixelRatio();

  useLayoutEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const pixels = Math.round(size * pixelRatio);

    canvas.width = pixels;
    canvas.height = pixels;

    return painter.attach(canvas);
  }, [painter, hasPhoto, size, pixelRatio]);

  return (
    <span
      data-avatar={size}
      className="block shrink-0 overflow-hidden"
      style={{
        width: size,
        height: size,
        borderRadius: shape === 'circle' ? '50%' : size * 0.1
      }}
    >
      {hasPhoto ? (
        <canvas
          ref={canvasRef}
          className="block size-full bg-(--avatar-backing)"
        />
      ) : (
        // the browser offers dragged images as files, so a drop would open them
        <img
          src="/sample-avatar.svg"
          alt=""
          draggable={false}
          width={size}
          height={size}
          className="block size-full"
        />
      )}
    </span>
  );
}
