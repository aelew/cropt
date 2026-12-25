import { Link } from '@tanstack/react-router';

import {
  beli,
  bereal,
  discord,
  instagram,
  linkedin,
  platforms,
  tiktok,
  x,
  youtube
} from './specs';
import type { Platform, PlatformId } from './specs';
import type { PlatformSpec } from './types';

const cropTips = {
  instagram: `Instagram shows your photo at ${instagram.avatars.profile.size} px on your desktop profile and just ${instagram.avatars.comment.size} px beside comments. Check the comment preview first. If your face is hard to recognize, zoom in a little, then check that the circle still leaves room above your head.`,
  discord: `Your Discord avatar shrinks from ${discord.avatars.fullProfile.size} px on your full profile to ${discord.avatars.directMessage.size} px in the direct message list. If you use an illustration, try framing a single character. Check the lower right corner where the status dot can cover part of the picture.`,
  twitter: `X shows your picture at ${x.avatars.post.size} px beside a post and ${x.avatars.quote.size} px inside a quoted post. If you use a logo, try the symbol on its own. Compare it in light and dark mode to see whether the edges disappear against either background.`,
  linkedin: `LinkedIn shows your headshot at ${linkedin.avatars.profile.size} px on your desktop profile and ${linkedin.avatars.comment.size} px beside a comment. Start with your head and shoulders in the circle. If the background draws more attention than your face in the comment preview, crop closer.`,
  tiktok: `TikTok shows your picture at ${tiktok.avatars.profile.size} px on your desktop profile and ${tiktok.avatars.video.size} px over a video. Check the video preview for details that blend into the footage. A plain background behind your face can help it stand out.`,
  youtube: `Your YouTube channel picture appears at ${youtube.avatars.channel.size} px on your desktop channel page and ${youtube.avatars.home.size} px on the home feed. If your logo includes your channel name, try cropping to the icon. Viewers can already read the name next to your picture.`,
  bereal: `The BeReal profile preview uses a tall ${bereal.avatars.profile.size} × ${bereal.avatars.profile.height} frame. Leave space on both sides of your face so the narrower frame doesn’t cut off your ears. Check the small feed preview before exporting.`,
  beli: `Beli shows your picture at ${beli.avatars.profile.size} px on your profile and ${beli.avatars.post.size} px beside a feed post. Keep your face in the center and large enough to recognize. Check the restaurant preview last, where your picture is only ${beli.avatars.friend.size} px in the list of friends.`
} satisfies Record<PlatformId, string>;

const estimates: Partial<Record<PlatformId, string>> = {
  instagram: 'Chat header and message sizes are estimates.',
  discord:
    'Message, member list, voice channel, and reply sizes are estimates.',
  twitter: 'Chat header and inbox sizes are estimates.',
  linkedin: 'Inbox and message sizes are estimates.',
  tiktok: 'Inbox and message sizes are estimates.',
  youtube: 'Reply and live chat sizes are estimates.'
};

function exportSize({ upload }: PlatformSpec) {
  return `${upload.size} × ${upload.size} px ${upload.type === 'image/png' ? 'PNG' : 'JPG'}`;
}

export function CropGuide({ spec }: { spec: Platform }) {
  return (
    <section className="border-t pt-6">
      <h2 className="headline text-xl text-balance">
        How to crop your {spec.name} profile picture
      </h2>
      <div className="text-muted-foreground mt-3 max-w-prose space-y-3 text-sm leading-relaxed text-pretty">
        <p>{cropTips[spec.id]}</p>
        <p>
          cropt exports a square file up to {exportSize(spec)}. If your crop is
          smaller, it keeps its original resolution. {spec.name} applies the
          final crop when you upload it.
        </p>
        {estimates[spec.id] && <p className="text-xs">{estimates[spec.id]}</p>}
      </div>
    </section>
  );
}

export function SizeGuide() {
  return (
    <section className="mt-12 border-t pt-6">
      <h2 className="headline text-xl text-balance md:text-2xl">
        Social media profile picture sizes
      </h2>
      <p className="text-muted-foreground mt-3 max-w-prose text-sm leading-relaxed text-pretty">
        Crop your photo once, then switch platforms to compare the results. The
        table shows the maximum export dimensions for each platform. Smaller
        crops keep their original resolution.
      </p>
      <table className="mt-4 w-full text-left text-sm">
        <thead className="text-muted-foreground text-xs">
          <tr>
            <th className="py-2 font-medium">Platform</th>
            <th className="text-right font-medium">Maximum export</th>
          </tr>
        </thead>
        <tbody>
          {platforms.map((spec) => (
            <tr key={spec.id} className="border-t">
              <th scope="row" className="font-medium">
                <Link
                  to={spec.path}
                  className="decoration-muted-foreground/50 inline-block py-3 underline underline-offset-4 hover:decoration-current"
                >
                  {spec.name}
                </Link>
              </th>
              <td className="text-right font-mono text-xs">
                {exportSize(spec)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
