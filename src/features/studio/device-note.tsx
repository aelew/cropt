import { ShieldCheckIcon } from 'lucide-react';

export function DeviceNote() {
  return (
    <p className="flex items-center justify-center gap-1 text-xs text-pretty text-emerald-700 dark:text-emerald-500">
      <ShieldCheckIcon strokeWidth={1.5} className="size-4" />
      Your photo stays on this device
    </p>
  );
}
