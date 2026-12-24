import type { ComponentType } from 'react';

import { DiscordGlance } from './previews/discord';
import { InstagramGlance } from './previews/instagram';
import { LinkedinGlance } from './previews/linkedin';
import { TiktokGlance } from './previews/tiktok';
import { XGlance } from './previews/x';
import { YoutubeGlance } from './previews/youtube';
import type { platforms } from './specs';

type PlatformId = (typeof platforms)[number]['id'];

/** One small mockup per platform for the homepage. */
export const glances: Record<PlatformId, ComponentType> = {
  instagram: InstagramGlance,
  discord: DiscordGlance,
  twitter: XGlance,
  linkedin: LinkedinGlance,
  tiktok: TiktokGlance,
  youtube: YoutubeGlance
};
