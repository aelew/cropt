import type { ZrizErrorCode } from '@zriz/core/dom';

export const NOT_AN_IMAGE =
  'That file is not an image. Choose a JPG, PNG, WebP or GIF.';

export const SAMPLE_FAILED =
  'The sample photo did not download. Check your connection, or choose your own photo.';

const MESSAGES: Partial<Record<ZrizErrorCode, string>> = {
  'unsupported-format':
    'This browser cannot open that format. Convert the photo to JPG or PNG, then try again.',
  'too-large': 'That photo has too many pixels to open. Choose a smaller copy.',
  timeout: 'That photo took too long to open. Choose a smaller copy.'
};

export function photoErrorMessage(code: ZrizErrorCode) {
  return (
    MESSAGES[code] ??
    'That photo did not open. The file may be damaged, so try another copy.'
  );
}
