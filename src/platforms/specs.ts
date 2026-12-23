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

export const x = defineSpec({
  id: 'x',
  name: 'X',
  path: '/x',
  description:
    'Preview your X profile picture on your profile, timeline, replies and messages at real size. Crop it here and export a 400 × 400 JPG.',
  intro:
    'On X your picture sits beside every post at 40 px. Quoted posts shrink it to 24 px, where only strong shapes survive.',
  surface: { light: '#ffffff', dark: '#000000' },
  accent: '#2a7fc9',
  avatars: {
    profile: { label: 'Profile', size: 128 },
    chatIntro: { label: 'Chat header', size: 64 },
    post: { label: 'Post', size: 40 },
    reply: { label: 'Reply', size: 40 },
    inbox: { label: 'Inbox', size: 40 },
    quote: { label: 'Quoted post', size: 24 }
  },
  upload: {
    size: 400,
    type: 'image/jpeg',
    guidance:
      'X recommends 400 × 400 px and accepts JPG, PNG or GIF files under 2 MB. Personal accounts show the picture as a circle.'
  }
});

export const linkedin = defineSpec({
  id: 'linkedin',
  name: 'LinkedIn',
  path: '/linkedin',
  description:
    'Preview your LinkedIn profile photo on your profile, feed posts, comments and messages at real size. Crop it here and export an 800 × 800 JPG.',
  intro:
    'Recruiters mostly meet your photo at 48 px in the feed and 56 px in messages, long before they open your profile.',
  surface: { light: '#ffffff', dark: '#1b1f23' },
  accent: '#2867b2',
  avatars: {
    profile: { label: 'Profile', size: 152 },
    sidebar: { label: 'Feed sidebar', size: 72 },
    inbox: { label: 'Inbox', size: 56 },
    post: { label: 'Post', size: 48 },
    message: { label: 'Message', size: 40 },
    comment: { label: 'Comment', size: 32 }
  },
  upload: {
    size: 800,
    type: 'image/jpeg',
    guidance:
      'LinkedIn accepts JPG or PNG files up to 8 MB, from 400 × 400 px to 7680 × 4320 px. It shows the photo as a circle.'
  }
});

export const tiktok = defineSpec({
  id: 'tiktok',
  name: 'TikTok',
  path: '/tiktok',
  description:
    'Preview your TikTok profile picture on your profile, beside videos, in comments and in messages at real size. Crop it here and export a 720 × 720 JPG.',
  intro:
    'Beside a video, the follow button covers the bottom edge of your picture. Leave some room under your chin.',
  surface: { light: '#ffffff', dark: '#121212' },
  accent: '#e0355a',
  avatars: {
    profile: { label: 'Profile', size: 172 },
    video: { label: 'Beside video', size: 48 },
    inbox: { label: 'Inbox', size: 48 },
    comment: { label: 'Comment', size: 40 },
    message: { label: 'Message', size: 32 },
    reply: { label: 'Reply', size: 24 }
  },
  upload: {
    size: 720,
    type: 'image/jpeg',
    guidance:
      'Upload a square of at least 200 × 200 px. A 720 × 720 px file stays sharp on the profile page. TikTok masks it to a circle.'
  }
});

export const youtube = defineSpec({
  id: 'youtube',
  name: 'YouTube',
  path: '/youtube',
  description:
    'Preview your YouTube channel picture on your channel, home feed, watch page, comments and live chat at real size. Crop it here and export an 800 × 800 JPG.',
  intro:
    'Viewers see your channel picture at 36 px under every thumbnail, and at 24 px in replies and live chat.',
  surface: { light: '#ffffff', dark: '#0f0f0f' },
  accent: '#cc3b33',
  avatars: {
    channel: { label: 'Channel', size: 160 },
    watch: { label: 'Watch page', size: 40 },
    home: { label: 'Home feed', size: 36 },
    comment: { label: 'Comment', size: 36 },
    reply: { label: 'Reply', size: 24 },
    liveChat: { label: 'Live chat', size: 24 }
  },
  upload: {
    size: 800,
    type: 'image/jpeg',
    guidance:
      'YouTube accepts JPG, PNG, BMP or still GIF files up to 15 MB. An 800 × 800 px square stays sharp at every size, and YouTube masks it to a circle.'
  }
});

export const platforms = [
  instagram,
  discord,
  x,
  linkedin,
  tiktok,
  youtube
] satisfies Array<PlatformSpec>;
