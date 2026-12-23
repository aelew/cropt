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

export const platforms = [instagram] satisfies Array<PlatformSpec>;
