import * as Cropper from '@zriz/react/cropper';

import { CropControls } from './crop-controls';
import { ExportPanel } from './export-panel';
import { PhotoPicker } from './photo-picker';
import { useStudio } from './studio-context';

const SAMPLE_PHOTO = '/sample-portrait.jpg';

export function Editor() {
  const { hasPhoto, isLoading, isDraggingFile, error } = useStudio();

  return (
    <section aria-label="Photo editor" className="bg-sheet rounded-2xl p-3">
      <Cropper.Viewport
        wheel="zoom"
        data-dropping={isDraggingFile || undefined}
        className="bg-well data-dropping:outline-crayon relative aspect-square rounded-xl p-4 text-white outline-4 -outline-offset-4 outline-transparent transition-[outline-color]"
      >
        <Cropper.Image alt="" />
        <Cropper.Mask />
        <Cropper.Area aria-label="Crop area">
          <Cropper.Grid />
        </Cropper.Area>
        {!hasPhoto && <EmptyFrame />}
        {isDraggingFile && (
          <p className="pointer-events-none absolute inset-x-0 bottom-6 text-center">
            <span className="bg-crayon rounded-full px-4 py-2 text-sm font-medium text-[#1c2028]">
              Drop to use this photo
            </span>
          </p>
        )}
      </Cropper.Viewport>

      <p
        role="status"
        className="text-alert px-1 text-sm not-empty:mt-3 not-empty:mb-1"
      >
        {error}
      </p>

      <div
        inert={!hasPhoto || isLoading}
        className="px-1 pt-4 transition-opacity inert:opacity-40"
      >
        <CropControls />
        <ExportPanel />
      </div>

      {hasPhoto && (
        <PhotoPicker className="border-rule hover:bg-table mt-2 h-11 w-full rounded-lg border text-sm font-medium transition-colors">
          Replace photo
        </PhotoPicker>
      )}
    </section>
  );
}

function EmptyFrame() {
  const { openPhoto, reportError, isLoading } = useStudio();

  async function openSample() {
    try {
      const response = await fetch(SAMPLE_PHOTO);

      if (!response.ok) {
        throw new Error(`Sample photo returned ${response.status}`);
      }

      const blob = await response.blob();

      openPhoto(new File([blob], 'sample.jpg', { type: blob.type }));
    } catch {
      reportError(
        'The sample photo did not download. Check your connection, or choose your own photo.'
      );
    }
  }

  return (
    <div className="absolute inset-4 grid place-items-center">
      <CropMarks />
      <div className="relative flex max-w-60 flex-col items-center text-center">
        <PhotoPicker className="bg-crayon h-12 rounded-full px-6 font-semibold text-[#1c2028] outline-white transition-transform active:scale-97">
          {isLoading ? 'Opening photo' : 'Choose a photo'}
        </PhotoPicker>
        <p className="mt-4 text-sm text-white/80">
          You can also drop one anywhere on this page, or paste it. It never
          leaves your device.
        </p>
        <button
          type="button"
          onClick={() => void openSample()}
          className="mt-3 rounded p-1 text-sm font-medium underline decoration-white/50 underline-offset-4 outline-white hover:decoration-white"
        >
          Try a sample photo
        </button>
      </div>
    </div>
  );
}

function CropMarks() {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden
      className="absolute inset-0 size-full fill-none stroke-white/40"
    >
      <circle
        cx="50"
        cy="50"
        r="49.5"
        strokeWidth="1"
        strokeDasharray="4 4"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M.5 9V.5H9M91 .5h8.5V9M99.5 91v8.5H91M9 99.5H.5V91"
        className="stroke-white"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
