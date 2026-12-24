import { useMediaQuery } from '@base-ui/react/unstable-use-media-query';
import { MoonIcon, SunIcon } from 'lucide-react';

import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { useStudio } from '@/features/studio/studio-context';

const schemes = [
  { id: 'light', label: 'Light preview', Icon: SunIcon },
  { id: 'dark', label: 'Dark preview', Icon: MoonIcon }
] as const;

export function SchemeToggle() {
  const { previewScheme, setPreviewScheme } = useStudio();
  const isSiteDark = useMediaQuery('(prefers-color-scheme: dark)', {});
  const activeScheme = previewScheme ?? (isSiteDark ? 'dark' : 'light');

  return (
    <ToggleGroup
      aria-label="Preview theme"
      variant="outline"
      spacing={0}
      value={[activeScheme]}
      onValueChange={([next]) => {
        // keep the current theme if a second press clears the selection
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
