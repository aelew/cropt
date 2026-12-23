import { SegmentedControl } from '@/components/segmented-control';
import { useStudio } from '@/features/studio/studio-context';
import type { PreviewScheme } from '@/features/studio/studio-context';

const SCHEMES: Array<{ id: PreviewScheme; label: string }> = [
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' }
];

export function SchemeToggle() {
  const { previewScheme, setPreviewScheme } = useStudio();

  return (
    <SegmentedControl
      label="Preview theme"
      options={SCHEMES}
      value={previewScheme}
      onChange={setPreviewScheme}
    />
  );
}
