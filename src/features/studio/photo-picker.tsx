import type { VariantProps } from 'class-variance-authority';
import { useEffect, useEffectEvent, useRef } from 'react';
import type { ComponentProps } from 'react';

import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useStudio } from './studio-context';

type PhotoPickerProps = ComponentProps<'label'> &
  VariantProps<typeof buttonVariants> & { disabled?: boolean };

// native label opens the file chooser before hydration, when no click handler exists
export function PhotoPicker({
  variant,
  size,
  disabled,
  className,
  children,
  'aria-label': ariaLabel,
  ...props
}: PhotoPickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { openPhoto } = useStudio();

  function takePhoto(input: HTMLInputElement) {
    const file = input.files?.[0];

    delete document.documentElement.dataset.photoWaiting;

    // clear the input so the same file can trigger another change event
    input.value = '';

    if (file) {
      openPhoto(file);
    }
  }

  const takeEarlyPhoto = useEffectEvent(() => {
    if (inputRef.current?.files?.length) {
      takePhoto(inputRef.current);
    }
  });

  useEffect(() => takeEarlyPhoto(), []);

  return (
    <label
      data-slot="button"
      {...props}
      className={cn(
        buttonVariants({ variant, size }),
        'has-focus-visible:border-ring has-focus-visible:ring-ring/50 relative cursor-pointer has-focus-visible:ring-3 has-disabled:pointer-events-none has-disabled:opacity-50',
        className
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        aria-label={ariaLabel}
        disabled={disabled}
        className="pointer-events-none absolute inset-0 size-full opacity-0"
        onChange={(event) => takePhoto(event.currentTarget)}
      />
      {children}
    </label>
  );
}
