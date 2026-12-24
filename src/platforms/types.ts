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
  surface: string;
  ink: string;
  strong?: string;
  online?: string;
  dim: string;
  line: string;
  fill: string;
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
