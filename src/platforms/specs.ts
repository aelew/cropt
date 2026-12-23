import type { PlatformSpec } from './types';

const defineSpec = <const T extends PlatformSpec>(spec: T) => spec;

export const instagram = defineSpec({
  id: 'instagram',
  name: 'Instagram',
  path: '/instagram',
  description:
    'Preview your Instagram profile picture on your profile, posts, comments and messages at real size. Crop it here and export a 1080 × 1080 JPG.',
  intro:
    'Instagram shows your picture at 150 px on your profile and 32 px almost everywhere else. If your face reads at 32, it reads anywhere.',
  surface: { light: '#ffffff', dark: '#0c1014' },
  accent: '#d6387f',
  avatars: {
    profile: { label: 'Profile', size: 150 },
    inbox: { label: 'Inbox', size: 56 },
    chatHeader: { label: 'Chat header', size: 44 },
    post: { label: 'Post', size: 32 },
    comment: { label: 'Comment', size: 32 },
    message: { label: 'Message', size: 28 }
  },
  upload: {
    size: 1080,
    type: 'image/jpeg',
    guidance:
      'Upload a square of at least 320 × 320 px. A 1080 × 1080 px file leaves room for sharp screens. Instagram masks it to a circle, so keep anything important out of the corners.'
  }
});

export const discord = defineSpec({
  id: 'discord',
  name: 'Discord',
  path: '/discord',
  description:
    'Preview your Discord avatar in profiles, server chat, direct messages and voice channels at real size. Crop it here and export a 1024 × 1024 PNG.',
  intro:
    'Discord places a status badge over the lower right of your avatar, and shrinks it to 16 px when someone replies to you.',
  surface: { light: '#ffffff', dark: '#1a1a1e' },
  accent: '#5c6bd8',
  avatars: {
    fullProfile: { label: 'Full profile', size: 120 },
    popout: { label: 'Profile popout', size: 80 },
    message: { label: 'Message', size: 40 },
    memberList: { label: 'Member list', size: 32 },
    directMessage: { label: 'Direct messages', size: 32 },
    voice: { label: 'Voice channel', size: 24 },
    reply: { label: 'Reply', size: 16 }
  },
  upload: {
    size: 1024,
    type: 'image/png',
    guidance:
      'Upload a square of at least 128 × 128 px. PNG keeps a transparent background, which then shows the page color behind it. Discord masks the square to a circle.'
  }
});

export const platforms = [instagram, discord] satisfies Array<PlatformSpec>;
