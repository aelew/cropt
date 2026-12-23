import type { ReactNode } from 'react';

import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

interface OptionToggleProps<T extends string> {
  label: string;
  options: Array<{ id: T; label: string; icon?: ReactNode }>;
  value: T;
  onChange: (value: T) => void;
}

/** A toggle group where one option is always on. */
export function OptionToggle<T extends string>({
  label,
  options,
  value,
  onChange
}: OptionToggleProps<T>) {
  return (
    <ToggleGroup
      aria-label={label}
      spacing={1}
      value={[value]}
      onValueChange={([next]) => {
        // pressing active option clears group, which would leave nothing to show
        const option = options.find(({ id }) => id === next);

        if (option) {
          onChange(option.id);
        }
      }}
    >
      {options.map((option) => (
        <ToggleGroupItem
          key={option.id}
          value={option.id}
          aria-label={option.icon ? option.label : undefined}
          className="max-md:h-11 max-md:min-w-11"
        >
          {option.icon ?? option.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
