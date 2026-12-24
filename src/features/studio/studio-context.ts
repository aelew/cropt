import { createContext, use } from 'react';

import type { PreviewScheme } from '@/platforms/types';
import type { CropPainter } from './crop-painter';

export interface StudioContextValue {
  painter: CropPainter;
  hasPhoto: boolean;
  isLoading: boolean;
  isDraggingFile: boolean;
  error: string | null;
  openPhoto: (file: File) => void;
  reportError: (message: string) => void;
  // null means the previews follow the site theme
  previewScheme: PreviewScheme | null;
  setPreviewScheme: (scheme: PreviewScheme) => void;

  // the homepage needs a selection because its URL has no platform
  exportPlatformId: string;
  setExportPlatformId: (id: string) => void;
}

export const StudioContext = createContext<StudioContextValue | null>(null);

export function useStudio() {
  const studio = use(StudioContext);

  if (!studio) {
    throw new Error('useStudio must run inside StudioProvider');
  }

  return studio;
}
