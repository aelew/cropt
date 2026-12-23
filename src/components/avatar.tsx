import { useLayoutEffect, useRef } from 'react';

import { useStudio } from '@/features/studio/studio-context';

export type AvatarShape = 'circle' | 'rounded-square';

interface AvatarProps {
  size: number;
  shape?: AvatarShape;
}

/** The visitor's picture at its real CSS pixel size, or sample until they add one. */
export function Avatar({ size, shape = 'circle' }: AvatarProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { painter, hasPhoto } = useStudio();

  useLayoutEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const pixels = Math.round(size * window.devicePixelRatio);

    canvas.width = pixels;
    canvas.height = pixels;

    return painter.attach(canvas);
  }, [painter, hasPhoto, size]);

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
        <canvas ref={canvasRef} className="block size-full" />
      ) : (
        <img
          src="/sample-avatar.webp"
          alt=""
          width={size}
          height={size}
          className="block size-full"
        />
      )}
    </span>
  );
}
