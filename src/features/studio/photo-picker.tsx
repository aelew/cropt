import { useRef } from 'react';
import type { ReactNode } from 'react';

import { useStudio } from './studio-context';

interface PhotoPickerProps {
  className?: string;
  children: ReactNode;
}

export function PhotoPicker({ className, children }: PhotoPickerProps) {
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

          // cleared so picking same file again still fires change
          event.target.value = '';

          if (file) {
            openPhoto(file);
          }
        }}
      />
      <button
        type="button"
        className={className}
        onClick={() => inputRef.current?.click()}
      >
        {children}
      </button>
    </>
  );
}
