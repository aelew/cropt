import { Badge } from '@/components/ui/badge';
import { useStudio } from './studio-context';
import { usePhotoIntake } from './use-photo-intake';

export function DropOverlay() {
  const { openPhoto } = useStudio();
  const isDraggingFile = usePhotoIntake(openPhoto);

  if (!isDraggingFile) {
    return null;
  }

  return (
    <div className="border-ring bg-background/70 pointer-events-none fixed inset-0 z-50 grid place-items-center border-4">
      <Badge className="h-auto px-4 py-2 text-sm">
        Drop anywhere to use this photo
      </Badge>
    </div>
  );
}
