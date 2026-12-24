import { useMediaQuery } from '@base-ui/react/unstable-use-media-query';
import { MoonIcon, SunIcon } from 'lucide-react';

import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { useStudio } from '@/features/studio/studio-context';
import { cn } from '@/lib/utils';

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
      spacing={0}
      className="relative isolate -mr-0.5 shrink-0"
      value={[activeScheme]}
      onValueChange={([next]) => {
        // keep the current theme if a second press clears the selection
        const scheme = schemes.find(({ id }) => id === next);

        if (scheme) {
          setPreviewScheme(scheme.id);
        }
      }}
    >
      {/* use the site theme until a choice is made, so first paint is correct */}
      <span
        aria-hidden
        className={cn(
          'pointer-events-none absolute inset-y-0 left-0 -z-10 w-1/2 p-0.5 transition-transform duration-250 ease-[cubic-bezier(0.2,0,0,1)]',
          previewScheme === null && 'dark:translate-x-full',
          previewScheme === 'dark' && 'translate-x-full'
        )}
      >
        <span className="bg-muted block size-full rounded-lg md:rounded-md" />
      </span>
      {schemes.map(({ id, label, Icon }) => (
        <ToggleGroupItem
          key={id}
          value={id}
          aria-label={label}
          className="text-muted-foreground hover:text-foreground aria-pressed:text-foreground size-11 rounded-md! transition-colors hover:bg-transparent aria-pressed:bg-transparent md:size-9"
        >
          <Icon strokeWidth={1.5} />
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
