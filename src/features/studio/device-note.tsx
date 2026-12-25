import { ShieldCheckIcon } from 'lucide-react';

export function DeviceNote() {
  return (
    <p className="text-muted-foreground flex items-center justify-center gap-1 text-xs text-pretty">
      <ShieldCheckIcon strokeWidth={1.5} className="size-4" />
      Your photo stays on this device
    </p>
  );
}
