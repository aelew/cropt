import type { PlatformSpec } from './types';

const defineSpec = <const T extends PlatformSpec>(spec: T) => spec;

export const instagram = defineSpec({
  id: 'instagram',
  name: 'Instagram',
  path: '/preview/instagram',
  description:
    'Compare your Instagram profile picture in posts, comments, and messages. Crop it in your browser and export a JPG up to 1080 × 1080 px.',
  intro: 'See your photo in posts and comments.',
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
    minimum: 320,
    type: 'image/jpeg',
    guidance: 'square, at least 320 × 320 px'
  }
});

export const discord = defineSpec({
  id: 'discord',
  name: 'Discord',
  path: '/preview/discord',
  description:
    'Preview your Discord avatar in server chat, voice channels, and direct messages. Crop your PFP and export a PNG up to 1024 × 1024 px.',
  intro: 'See your photo in chat and calls.',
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
    minimum: 128,
    type: 'image/png',
    guidance: 'square PNG, at least 128 × 128 px'
  }
});

export const x = defineSpec({
  id: 'twitter',
  name: 'X (Twitter)',
  path: '/preview/twitter',
  description:
    'Check your X (Twitter) profile picture in posts, replies, and quoted posts. Crop your photo and export a JPG up to 400 × 400 px.',
  intro: 'See your photo in posts and replies.',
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
    guidance: '400 × 400 JPG/PNG, under 2 MB'
  }
});

export const linkedin = defineSpec({
  id: 'linkedin',
  name: 'LinkedIn',
  path: '/preview/linkedin',
  description:
    'Preview your LinkedIn profile photo in the feed, comments, and messages. Crop your headshot and export a JPG up to 800 × 800 px.',
  intro: 'See your photo in the feed and inbox.',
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
    guidance: '800 × 800 JPG/PNG, up to 8 MB'
  }
});

export const tiktok = defineSpec({
  id: 'tiktok',
  name: 'TikTok',
  path: '/preview/tiktok',
  description:
    'See how your TikTok profile picture looks on videos, in comments, and in replies. Crop your photo and export a JPG up to 720 × 720 px.',
  intro: 'See your photo on videos and in replies.',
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
    minimum: 200,
    type: 'image/jpeg',
    guidance: 'square, at least 200 × 200 px'
  }
});

export const youtube = defineSpec({
  id: 'youtube',
  name: 'YouTube',
  path: '/preview/youtube',
  description:
    'Compare your YouTube channel picture on your channel, the home feed, and the watch page. Crop and export a JPG up to 800 × 800 px.',
  intro: 'See your photo in comments and live chat.',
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
    guidance: '800 × 800 JPG/PNG, up to 15 MB'
  }
});

const berealColors = {
  page: '#000000',
  surface: '#000000',
  ink: '#ffffff',
  dim: '#99999e',
  line: '#1c1c1e',
  fill: '#202020',
  raised: '#565658',
  accent: '#ffffff',
  link: '#3395ff'
};

export const bereal = defineSpec({
  id: 'bereal',
  name: 'BeReal',
  path: '/preview/bereal',
  description:
    'Check the tall BeReal profile crop and the smaller photos in your feed and comments. Export a square JPG up to 1350 × 1350 px.',
  intro: 'See your photo in the feed and comments.',
  font: "-apple-system, system-ui, 'Segoe UI', sans-serif",
  sizeNote: 'Actual size on mobile',
  colors: { light: berealColors, dark: berealColors },
  avatars: {
    profile: { label: 'Profile', size: 402, height: 450 },
    feed: { label: 'Feed', size: 32 },
    post: { label: 'Post detail', size: 32 },
    comment: { label: 'Comment', size: 32 }
  },
  upload: {
    size: 1350,
    type: 'image/jpeg',
    guidance: 'center your face for the taller crop'
  }
});

const beliColors = {
  page: '#ffffff',
  surface: '#ffffff',
  ink: '#000000',
  dim: '#939599',
  line: '#e5e5e5',
  fill: '#eeeeee',
  raised: '#ffffff',
  accent: '#144f5d',
  link: '#144f5d'
};

export const beli = defineSpec({
  id: 'beli',
  name: 'Beli',
  path: '/preview/beli',
  description:
    'Check your Beli profile picture on your profile, in the feed, and on restaurant pages. Crop it and export a JPG up to 1080 × 1080 px.',
  intro: 'See your photo in the feed and on bookmarked restaurants.',
  font: "-apple-system, system-ui, 'Segoe UI', sans-serif",
  sizeNote: 'Actual size on mobile',
  colors: { light: beliColors, dark: beliColors },
  avatars: {
    profile: { label: 'Profile', size: 100 },
    post: { label: 'Feed post', size: 60 },
    ask: { label: 'Ask for recs', size: 44 },
    tab: { label: 'Tab bar', size: 30 },
    friend: { label: 'Friends list', size: 20 }
  },
  upload: {
    size: 1080,
    type: 'image/jpeg',
    guidance: 'center your face, shown at 20–100 px'
  }
});

export const platforms = [
  instagram,
  discord,
  x,
  linkedin,
  tiktok,
  youtube,
  bereal,
  beli
] satisfies Array<PlatformSpec>;

export type Platform = (typeof platforms)[number];
export type PlatformId = Platform['id'];
