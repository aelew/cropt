import type { ComponentType } from 'react';

export interface AvatarSlot {
  label: string;
  /** CSS pixels in platform's desktop web layout. */
  size: number;
}

export interface PlatformColors {
  /** Page color around content. Same as surface on most platforms. */
  page: string;
  /** Color directly behind avatar. It decides whether edges stay visible. */
  surface: string;
  ink: string;
  strong?: string;
  online?: string;
  dim: string;
  line: string;
  /** Quiet buttons and chips. */
  fill: string;
  /** Incoming messages, where they differ from fill. */
  bubble?: string;
  /** Selected rows and floating cards. */
  raised: string;
  /** Main buttons and outgoing messages. */
  accent: string;
  link: string;
}

export interface PlatformSpec {
  id: string;
  name: string;
  path: string;
  /** Used as page meta description. */
  description: string;
  /** Visible introduction under page heading. */
  intro: string;
  /** Platform's own font stack, so visitors who have the font see it. */
  font: string;
  displayFont?: string;
  colors: Record<'light' | 'dark', PlatformColors>;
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
