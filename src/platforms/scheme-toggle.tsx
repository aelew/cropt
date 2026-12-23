import { MoonIcon, SunIcon } from 'lucide-react';

import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { useStudio } from '@/features/studio/studio-context';

const schemes = [
  { id: 'light', label: 'Light preview', Icon: SunIcon },
  { id: 'dark', label: 'Dark preview', Icon: MoonIcon }
] as const;

export function SchemeToggle() {
  const { previewScheme, setPreviewScheme } = useStudio();

  return (
    <ToggleGroup
      aria-label="Preview theme"
      variant="outline"
      spacing={0}
      value={[previewScheme]}
      onValueChange={([next]) => {
        // pressing active option clears group, which would leave no theme
        const scheme = schemes.find(({ id }) => id === next);

        if (scheme) {
          setPreviewScheme(scheme.id);
        }
      }}
    >
      {schemes.map(({ id, label, Icon }) => (
        <ToggleGroupItem
          key={id}
          value={id}
          aria-label={label}
          className="text-muted-foreground aria-pressed:bg-accent aria-pressed:text-accent-foreground max-md:h-11 max-md:min-w-11"
        >
          <Icon strokeWidth={1.5} />
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
