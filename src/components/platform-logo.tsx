import { cn } from '@/lib/utils';
import type { PlatformId } from '@/platforms/specs';

interface PlatformLogoProps {
  id: PlatformId;
  className: string;
}

export function PlatformLogo({ id, className }: PlatformLogoProps) {
  const hasDarkLogo = id === 'twitter' || id === 'tiktok';

  return (
    <span className={className}>
      <img
        src={`/logos/${id}.svg`}
        alt=""
        draggable={false}
        className={cn('size-full object-contain', hasDarkLogo && 'dark:hidden')}
      />
      {/* follow the site theme class because a picture source can lag behind it */}
      {hasDarkLogo && (
        <img
          src={`/logos/${id}-dark.svg`}
          alt=""
          draggable={false}
          className="hidden size-full object-contain dark:block"
        />
      )}
    </span>
  );
}
