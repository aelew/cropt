import { CircleAlertIcon } from 'lucide-react';
import type { PropsWithChildren } from 'react';

import { Alert, AlertDescription } from '@/components/ui/alert';

export function ErrorAlert({ children }: PropsWithChildren) {
  return (
    <Alert variant="destructive">
      <CircleAlertIcon />
      <AlertDescription className="text-pretty">{children}</AlertDescription>
    </Alert>
  );
}
