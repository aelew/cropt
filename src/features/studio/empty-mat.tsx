import { CropIcon, ImageUpIcon } from 'lucide-react';

import { CropMarks } from '@/components/crop-marks';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { PhotoPicker } from './photo-picker';
import { useStudio } from './studio-context';

export function EmptyMat() {
  const { openSamplePhoto, isLoading } = useStudio();

  return (
    <div className="absolute inset-0 grid place-items-center">
      <CropMarks />
      <div className="relative flex flex-col items-center gap-1 px-6 text-center">
        <div className="bg-card text-mat-foreground/80 mb-2 grid size-11 place-items-center rounded-xl border shadow-sm">
          <CropIcon className="size-5" />
        </div>
        <p className="headline-sm text-lg">Add a photo</p>
        <p className="text-mat-foreground/70 mb-3 text-[13px] text-pretty max-md:hidden">
          Drop or paste an image anywhere
        </p>
        <PhotoPicker
          size="lg"
          disabled={isLoading}
          className="h-11 px-5 shadow-xs has-data-[icon=inline-start]:pl-4 max-md:mt-3 md:h-10"
        >
          {isLoading ? (
            <Spinner data-icon="inline-start" />
          ) : (
            <>
              <ImageUpIcon
                strokeWidth={1.5}
                data-icon="inline-start"
                className="in-data-photo-waiting:hidden"
              />
              <Spinner
                data-icon="inline-start"
                className="hidden in-data-photo-waiting:block"
              />
            </>
          )}
          Choose photo
        </PhotoPicker>
        <Button
          variant="link"
          disabled={isLoading}
          onClick={openSamplePhoto}
          className="text-mat-foreground h-11 text-[13px] font-normal"
        >
          <img
            src="/sample-thumbnail.jpg"
            width={20}
            height={20}
            alt=""
            draggable={false}
            className="size-5 rounded-full object-cover object-left"
          />
          Try a sample
        </Button>
      </div>
    </div>
  );
}
