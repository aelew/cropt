import type { ReactElement } from 'react';

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger
} from '@/components/ui/tooltip';

interface WithTooltipProps {
  label: string;
  children: ReactElement;
}

export function WithTooltip({ label, children }: WithTooltipProps) {
  return (
    <Tooltip>
      <TooltipTrigger aria-label={label} render={children} />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}
