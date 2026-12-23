import { MoonIcon, SunIcon } from 'lucide-react';

import { OptionToggle } from '@/components/option-toggle';
import { useStudio } from '@/features/studio/studio-context';

export function SchemeToggle() {
  const { previewScheme, setPreviewScheme } = useStudio();

  return (
    <OptionToggle
      label="Preview theme"
      options={[
        { id: 'light', label: 'Light', icon: <SunIcon /> },
        { id: 'dark', label: 'Dark', icon: <MoonIcon /> }
      ]}
      value={previewScheme}
      onChange={setPreviewScheme}
    />
  );
}
