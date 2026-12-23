import type { ReactNode } from 'react';

import { Avatar } from '@/components/avatar';
import { Bar, Meta, Name, Picture, Stranger } from '../mock';
import { youtube } from '../specs';
import type { PreviewView } from '../types';

const { avatars } = youtube;

function Channel() {
  return (
    <div className="mx-auto max-w-3xl">
      <Picture className="aspect-[6/1] rounded-xl" />
      <div className="mt-4 flex flex-wrap items-center gap-6">
        <Avatar size={avatars.channel.size} />
        <div>
          <Name className="block text-4xl">Your channel</Name>
          <p className="mt-2 text-sm">
            <b className="font-medium">@yourchannel</b>{' '}
            <span className="text-mock-dim">612 subscribers, 48 videos</span>
          </p>
          <span className="bg-mock-ink mt-4 inline-block rounded-full px-4 py-2 text-sm font-medium text-(--mock-surface)">
            Subscribe
          </span>
        </div>
      </div>
    </div>
  );
}

function Home() {
  const { home } = avatars;

  return (
    <div className="grid gap-x-4 gap-y-8 @xl:grid-cols-2">
      <VideoCard avatar={<Avatar size={home.size} />}>
        <p className="font-medium">Building a cabin in a single weekend</p>
        <Meta className="mt-1 block text-sm">
          Your channel, 1.2K views, 2 hours ago
        </Meta>
      </VideoCard>
      {[1, 2, 3].map((tone) => (
        <VideoCard
          key={tone}
          variant={tone}
          avatar={<Stranger size={home.size} tone={tone} />}
        >
          <Bar className="mt-1 w-4/5" />
          <Bar className="mt-3 w-1/2" />
        </VideoCard>
      ))}
    </div>
  );
}

interface VideoCardProps {
  avatar: ReactNode;
  variant?: number;
  children: ReactNode;
}

function VideoCard({ avatar, variant, children }: VideoCardProps) {
  return (
    <div>
      <Picture className="aspect-video rounded-xl" variant={variant} />
      <div className="mt-3 flex gap-3">
        {avatar}
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}

function Watch() {
  return (
    <div className="mx-auto max-w-2xl">
      <Picture className="aspect-video rounded-xl" variant={1} />
      <p className="mt-3 text-xl font-semibold">
        Building a cabin in a single weekend
      </p>
      <div className="mt-3 flex items-center gap-3">
        <Avatar size={avatars.watch.size} />
        <div>
          <Name className="block text-base font-medium">Your channel</Name>
          <Meta>612 subscribers</Meta>
        </div>
        <span className="bg-mock-ink ml-3 rounded-full px-4 py-2 text-sm font-medium text-(--mock-surface)">
          Subscribe
        </span>
      </div>
    </div>
  );
}

function Comments() {
  const { comment, reply } = avatars;

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <div className="flex gap-4">
        <Stranger size={comment.size} tone={2} />
        <div className="flex flex-1 flex-col gap-2 pt-1">
          <Bar className="w-28" />
          <Bar className="w-3/4" />
        </div>
      </div>
      <div className="flex gap-4">
        <Avatar size={comment.size} />
        <div className="flex-1 text-sm">
          <p>
            <b className="text-[13px] font-medium">@yourchannel</b>{' '}
            <Meta>2 hours ago</Meta>
          </p>
          <p className="mt-0.5">The joinery at 4:12 is worth rewatching.</p>
          <div className="mt-4 flex gap-4">
            <Stranger size={reply.size} tone={1} />
            <div className="flex flex-1 flex-col gap-2">
              <Bar className="w-24" />
              <Bar className="w-1/2" />
            </div>
          </div>
          <div className="mt-4 flex gap-4">
            <Avatar size={reply.size} />
            <div>
              <p>
                <b className="text-[13px] font-medium">@yourchannel</b>{' '}
                <Meta>1 hour ago</Meta>
              </p>
              <p className="mt-0.5">Plans are in the description.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LiveChat() {
  const { liveChat } = avatars;

  return (
    <div className="border-mock-line mx-auto max-w-sm rounded-xl border">
      <p className="border-mock-line border-b px-4 py-3 font-medium">
        Live chat
      </p>
      <div className="flex flex-col gap-3 p-4 text-[13px]">
        {[1, 3, 0].map((tone) => (
          <div key={tone} className="flex items-center gap-4">
            <Stranger size={liveChat.size} tone={tone} />
            <Bar className="w-16 opacity-70" />
            <Bar className="w-32" />
          </div>
        ))}
        <p className="flex items-center gap-4">
          <Avatar size={liveChat.size} />
          <span>
            <span className="text-mock-dim mr-2 font-medium">@yourchannel</span>
            Hello from Lisbon
          </span>
        </p>
        <div className="flex items-center gap-4">
          <Stranger size={liveChat.size} tone={2} />
          <Bar className="w-20 opacity-70" />
          <Bar className="w-24" />
        </div>
      </div>
    </div>
  );
}

export const youtubeViews: Array<PreviewView> = [
  { id: 'channel', label: 'Channel', Component: Channel },
  { id: 'home', label: 'Home', Component: Home },
  { id: 'watch', label: 'Watch page', Component: Watch },
  { id: 'comments', label: 'Comments', Component: Comments },
  { id: 'live-chat', label: 'Live chat', Component: LiveChat }
];
