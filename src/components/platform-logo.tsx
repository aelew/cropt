import type { platforms } from '@/platforms/specs';

interface PlatformLogoProps {
  id: (typeof platforms)[number]['id'];
  className: string;
}

// platform marks come from SVGL
export function PlatformLogo({ id, className }: PlatformLogoProps) {
  return (
    <picture className={className}>
      {(id === 'twitter' || id === 'tiktok') && (
        <source
          media="(prefers-color-scheme: dark)"
          srcSet={`/logos/${id}-dark.svg`}
        />
      )}
      <img
        src={`/logos/${id}.svg`}
        alt=""
        className="size-full object-contain"
      />
    </picture>
  );
}
