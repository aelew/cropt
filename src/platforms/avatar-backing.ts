import type { CSSProperties } from 'react';

import type { PlatformSpec } from './types';

// JPG exports have no transparency, so zriz fills those pixels with white
export function avatarBacking({ upload }: PlatformSpec) {
  return {
    '--avatar-backing': upload.type === 'image/jpeg' ? 'white' : 'transparent'
  } as CSSProperties;
}
