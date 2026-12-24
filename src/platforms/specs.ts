import type { PlatformSpec } from './types';

const defineSpec = <const T extends PlatformSpec>(spec: T) => spec;

export const instagram = defineSpec({
  id: 'instagram',
  name: 'Instagram',
  path: '/instagram',
  description:
    'Preview your Instagram profile picture on your profile, posts, comments and messages at real size. Crop it here and export a 1080 × 1080 JPG.',
  intro:
    'Instagram shows your picture at 150 px on your desktop profile, 32 px beside posts and comments, and 28 px in messages.',
  font: "-apple-system, system-ui, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
  colors: {
    light: {
      page: '#ffffff',
      surface: '#ffffff',
      ink: '#000000',
      dim: '#737373',
      line: '#dbdfe4',
      fill: '#f0f2f5',
      bubble: '#f3f5f7',
      raised: '#f3f5f7',
      accent: '#4a5df9',
      link: '#4150f7'
    },
    dark: {
      page: '#0c1014',
      surface: '#0c1014',
      ink: '#f5f5f5',
      dim: '#a8a8a8',
      line: '#2b3036',
      fill: '#25292e',
      bubble: '#25292e',
      raised: '#25292e',
      accent: '#4a5df9',
      link: '#708dff'
    }
  },
  avatars: {
    profile: { label: 'Profile', size: 150, mobileSize: 77 },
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
  font: "'gg sans', 'Mock Schibsted Grotesk', 'Noto Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif",
  colors: {
    light: {
      page: '#f3f3f4',
      surface: '#fbfbfb',
      ink: '#2e2e34',
      online: '#269153',
      dim: '#6c6d76',
      line: 'rgb(151 151 159 / 0.28)',
      fill: 'rgb(151 151 159 / 0.24)',
      raised: '#ffffff',
      accent: '#5865f2',
      link: '#006dd4'
    },
    dark: {
      page: '#121214',
      surface: '#1a1a1e',
      ink: '#efeff1',
      strong: '#fbfbfb',
      online: '#45a366',
      dim: '#96979e',
      line: 'rgb(151 151 159 / 0.12)',
      fill: 'rgb(151 151 159 / 0.2)',
      raised: '#242429',
      accent: '#5865f2',
      link: '#4d96ee'
    }
  },
  avatars: {
    fullProfile: { label: 'Full profile', size: 120 },
    popout: { label: 'Profile popout', size: 80 },
    message: { label: 'Message', size: 40 },
    memberList: { label: 'Member list', size: 32 },
    directMessage: { label: 'Direct messages', size: 32 },
    userPanel: { label: 'Your panel', size: 32 },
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
  id: 'twitter',
  name: 'X (Twitter)',
  path: '/twitter',
  description:
    'Preview your X (Twitter) profile picture on your profile, timeline, replies and messages at real size. Crop it here and export a 400 × 400 JPG.',
  intro:
    'On X (Twitter), your picture sits beside every post at 40 px. Quoted posts shrink it to 24 px, where only strong shapes survive.',
  font: "TwitterChirp, 'Mock Libre Franklin', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
  colors: {
    light: {
      page: '#ffffff',
      surface: '#ffffff',
      ink: '#0f1419',
      dim: '#536471',
      line: '#eff3f4',
      fill: '#eff3f4',
      bubble: '#eff3f4',
      raised: '#f7f9f9',
      accent: '#1d9bf0',
      link: '#1d9bf0'
    },
    dark: {
      page: '#000000',
      surface: '#000000',
      ink: '#e7e9ea',
      strong: '#eff3f4',
      dim: '#71767b',
      line: '#2f3336',
      fill: '#202327',
      bubble: '#2f3336',
      raised: '#16181c',
      accent: '#1d9bf0',
      link: '#1d9bf0'
    }
  },
  avatars: {
    profile: { label: 'Profile', size: 134 },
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
      'X (Twitter) recommends 400 × 400 px and accepts JPG, PNG or GIF files under 2 MB. Personal accounts show the picture as a circle.'
  }
});

export const linkedin = defineSpec({
  id: 'linkedin',
  name: 'LinkedIn',
  path: '/linkedin',
  description:
    'Preview your LinkedIn profile photo on your profile, feed posts, comments and messages at real size. Crop it here and export an 800 × 800 JPG.',
  intro:
    'LinkedIn shows your photo at 152 px on your profile, 48 px in the feed and 56 px in messages.',
  font: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
  colors: {
    light: {
      page: '#f4f2ee',
      surface: '#ffffff',
      ink: 'rgb(0 0 0 / 0.9)',
      dim: 'rgb(0 0 0 / 0.6)',
      line: 'rgb(140 140 140 / 0.2)',
      fill: '#f4f2ee',
      raised: '#edf3f8',
      accent: '#0a66c2',
      link: '#0a66c2'
    },
    dark: {
      page: '#000000',
      surface: '#1b1f23',
      ink: 'rgb(255 255 255 / 0.9)',
      dim: 'rgb(255 255 255 / 0.6)',
      line: 'rgb(140 140 140 / 0.25)',
      fill: '#293037',
      raised: '#293037',
      accent: '#0a66c2',
      link: '#71b7fb'
    }
  },
  avatars: {
    profile: { label: 'Profile', size: 152 },
    sidebar: { label: 'Feed sidebar', size: 76 },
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
    'Preview your TikTok profile picture on your profile, on videos, in comments and in messages at real size. Crop it here and export a 720 × 720 JPG.',
  intro:
    'TikTok shows your picture at 172 px on your profile, 32 px in comments and 24 px on videos and in replies.',
  font: "'Mock TikTok Sans', Arial, Tahoma, sans-serif",
  colors: {
    light: {
      page: '#ffffff',
      surface: '#ffffff',
      ink: '#161823',
      dim: 'rgb(0 0 0 / 0.48)',
      line: 'rgb(22 24 35 / 0.12)',
      fill: 'rgb(0 0 0 / 0.05)',
      raised: '#f8f8f8',
      accent: '#fe2c55',
      link: '#fe2c55'
    },
    dark: {
      page: '#000000',
      surface: '#000000',
      ink: 'rgb(255 255 255 / 0.9)',
      strong: '#f6f6f6',
      dim: 'rgb(255 255 255 / 0.6)',
      line: 'rgb(255 255 255 / 0.12)',
      fill: 'rgb(255 255 255 / 0.13)',
      raised: '#1e1e1e',
      accent: '#fe2c55',
      link: '#fe2c55'
    }
  },
  avatars: {
    profile: { label: 'Profile', size: 172 },
    inbox: { label: 'Inbox', size: 48 },
    comment: { label: 'Comment', size: 32 },
    message: { label: 'Message', size: 32 },
    video: { label: 'Video', size: 24 },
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
  font: "'Mock Roboto', Arial, sans-serif",
  displayFont: "'YouTube Marquee', 'Mock Roboto', Arial, sans-serif",
  colors: {
    light: {
      page: '#ffffff',
      surface: '#ffffff',
      ink: '#0f0f0f',
      dim: '#606060',
      line: 'rgb(0 0 0 / 0.1)',
      fill: 'rgb(0 0 0 / 0.05)',
      raised: '#ffffff',
      accent: '#ff0033',
      link: '#065fd4'
    },
    dark: {
      page: '#0f0f0f',
      surface: '#0f0f0f',
      ink: '#f1f1f1',
      dim: '#aaaaaa',
      line: 'rgb(255 255 255 / 0.2)',
      fill: 'rgb(255 255 255 / 0.1)',
      raised: '#212121',
      accent: '#ff0033',
      link: '#3ea6ff'
    }
  },
  avatars: {
    channel: { label: 'Channel', size: 160, mobileSize: 72 },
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
