import type { ComponentType } from 'react';

export interface AvatarSlot {
  label: string;
  /** CSS pixels in platform's desktop web layout. */
  size: number;
}

export interface PlatformSpec {
  id: string;
  name: string;
  path: string;
  /** Used as page meta description. */
  description: string;
  /** Visible introduction under page heading. */
  intro: string;
  /** Page color behind avatar in each scheme. It decides whether edges stay visible. */
  surface: Record<'light' | 'dark', string>;
  /** Tints mockup pictures and links. */
  accent: string;
  avatars: Record<string, AvatarSlot>;
  upload: {
    /** Side of exported square in pixels. */
    size: number;
    type: 'image/jpeg' | 'image/png';
    guidance: string;
  };
}

export interface PreviewView {
  id: string;
  label: string;
  Component: ComponentType;
}
