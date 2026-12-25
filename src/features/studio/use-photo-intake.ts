import { useEffect, useEffectEvent, useState } from 'react';

export function usePhotoIntake(openPhoto: (file: File) => void) {
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const onPhoto = useEffectEvent(openPhoto);

  useEffect(() => {
    // track nested events so a child dragleave cannot clear the drop hint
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
      // some apps copy text with a picture of it, and a name field needs the text
      if (
        event.target instanceof HTMLElement &&
        event.target.isContentEditable &&
        event.clipboardData?.types.includes('text/plain')
      ) {
        return;
      }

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
