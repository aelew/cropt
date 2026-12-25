import type { ComponentType } from 'react';

import { BeliGlance } from './previews/beli';
import { BerealGlance } from './previews/bereal';
import { DiscordGlance } from './previews/discord';
import { InstagramGlance } from './previews/instagram';
import { LinkedinGlance } from './previews/linkedin';
import { TiktokGlance } from './previews/tiktok';
import { XGlance } from './previews/x';
import { YoutubeGlance } from './previews/youtube';
import type { PlatformId } from './specs';

export const glances: Record<PlatformId, ComponentType> = {
  instagram: InstagramGlance,
  discord: DiscordGlance,
  twitter: XGlance,
  linkedin: LinkedinGlance,
  tiktok: TiktokGlance,
  youtube: YoutubeGlance,
  bereal: BerealGlance,
  beli: BeliGlance
};
