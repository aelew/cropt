import { useEffect, useEffectEvent, useState } from 'react';

/** Accepts photos dropped anywhere on page or pasted from clipboard. */
export function usePhotoIntake(openPhoto: (file: File) => void) {
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const onPhoto = useEffectEvent(openPhoto);

  useEffect(() => {
    // dragenter and dragleave also fire for every child element
    let depth = 0;

    const hasFiles = (event: DragEvent) =>
      event.dataTransfer?.types.includes('Files') ?? false;

    const onDragEnter = (event: DragEvent) => {
      if (hasFiles(event)) {
        depth += 1;
        setIsDraggingFile(true);
      }
    };

    const onDragLeave = (event: DragEvent) => {
      if (hasFiles(event)) {
        depth = Math.max(0, depth - 1);
        setIsDraggingFile(depth > 0);
      }
    };

    // browser opens dropped file in place of page unless dragover is canceled
    const onDragOver = (event: DragEvent) => {
      if (hasFiles(event)) {
        event.preventDefault();
      }
    };

    const onDrop = (event: DragEvent) => {
      const file = event.dataTransfer?.files[0];

      depth = 0;
      setIsDraggingFile(false);

      if (file) {
        event.preventDefault();
        onPhoto(file);
      }
    };

    const onPaste = (event: ClipboardEvent) => {
      const file = event.clipboardData?.files[0];

      if (file) {
        event.preventDefault();
        onPhoto(file);
      }
    };

    window.addEventListener('dragenter', onDragEnter);
    window.addEventListener('dragleave', onDragLeave);
    window.addEventListener('dragover', onDragOver);
    window.addEventListener('drop', onDrop);
    window.addEventListener('paste', onPaste);

    return () => {
      window.removeEventListener('dragenter', onDragEnter);
      window.removeEventListener('dragleave', onDragLeave);
      window.removeEventListener('dragover', onDragOver);
      window.removeEventListener('drop', onDrop);
      window.removeEventListener('paste', onPaste);
    };
  }, []);

  return isDraggingFile;
}
