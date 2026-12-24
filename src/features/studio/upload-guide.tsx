import type { PlatformSpec } from '@/platforms/types';

interface UploadGuideProps {
  spec: PlatformSpec;
}

export function UploadGuide({ spec: { name, upload } }: UploadGuideProps) {
  return (
    <p className="text-muted-foreground text-center text-xs text-pretty">
      {name}: {upload.guidance}
    </p>
  );
}
