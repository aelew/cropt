import type { ComponentType } from 'react';

export type PreviewScheme = 'light' | 'dark';

export interface AvatarSlot {
  label: string;
  // use desktop web measurements in CSS pixels
  size: number;
  mobileSize?: number;
}

export interface PlatformColors {
  page: string;
  // use the color behind the avatar so the preview reflects edge contrast
  surface: string;
  ink: string;
  strong?: string;
  online?: string;
  dim: string;
  line: string;
  fill: string;
  // use a separate incoming message color if it differs from fill
  bubble?: string;
  raised: string;
  accent: string;
  link: string;
}

export interface PlatformSpec {
  id: string;
  name: string;
  path: string;
  description: string;
  intro: string;
  font: string;
  displayFont?: string;
  colors: Record<PreviewScheme, PlatformColors>;
  avatars: Record<string, AvatarSlot>;
  upload: {
    // recommended side length in pixels, which also caps exports
    size: number;
    // omit when the platform does not state a minimum side length
    minimum?: number;
    type: 'image/jpeg' | 'image/png';
    guidance: string;
  };
}

export interface PreviewView {
  id: string;
  label: string;
  Component: ComponentType;
}
