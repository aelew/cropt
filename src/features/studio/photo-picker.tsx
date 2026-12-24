import { useRef } from 'react';
import type { ComponentProps } from 'react';

import { Button } from '@/components/ui/button';
import { useStudio } from './studio-context';

export function PhotoPicker(props: ComponentProps<typeof Button>) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { openPhoto } = useStudio();

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];

          // clear the input so the same file can trigger another change event
          event.target.value = '';

          if (file) {
            openPhoto(file);
          }
        }}
      />
      <Button {...props} onClick={() => inputRef.current?.click()} />
    </>
  );
}
