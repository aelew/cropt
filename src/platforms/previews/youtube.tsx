import { cn } from 'cn';
import {
  ArrowDownWideNarrowIcon,
  BookmarkIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  EllipsisVerticalIcon,
  ForwardIcon,
  Link2Icon,
  PlayIcon,
  SquarePlayIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  UsersRoundIcon
} from 'lucide-react';
import type { ReactNode } from 'react';

import { Avatar } from '@/components/avatar';
import { DisplayName, PreviewText, Username } from '../identity';
import { Meta, Name, Picture, Stranger } from '../mock';
import { youtube } from '../specs';
import type { PreviewView } from '../types';

const { avatars } = youtube;

const VIDEO_TITLE = 'i moved my ai startup to a tahoe cabin';

const channelVideos = [
  { title: VIDEO_TITLE, length: '18:35', variant: 2 },
  { title: 'a stove for a very small room', length: '12:08', variant: 4 },
  { title: 'what the first winter broke', length: '24:51', variant: 0 }
];

interface SubscribeButtonProps {
  className: string;
}

function SubscribeButton({ className }: SubscribeButtonProps) {
  return (
    <span
      className={cn(
        'bg-mock-ink text-mock-surface flex h-10 w-fit items-center rounded-full px-4 text-sm font-medium',
        className
      )}
    >
      Subscribe
    </span>
  );
}

function Channel() {
  return (
    <div className="px-4 py-4 @2xl:px-8 @2xl:py-6">
      <Picture className="aspect-[1284/207] rounded-lg @xl:rounded-[16px]" />
      <div className="mt-4 grid grid-cols-[auto_1fr] items-center gap-x-3 pb-2 text-sm/5 @xl:gap-x-4">
        <div className="@xl:hidden">
          <Avatar size={avatars.channel.mobileSize} />
        </div>
        <div className="row-span-2 @max-xl:hidden">
          <Avatar size={avatars.channel.size} />
        </div>
        <div className="min-w-0">
          <p className="font-mock-display text-2xl/7 font-semibold @xl:text-4xl/[50px]">
            <DisplayName />
          </p>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-2">
            <span className="font-medium">
              @<Username />
            </span>
            <span className="flex items-center gap-1">
              <UsersRoundIcon size={12} />{' '}
              <PreviewText label="Subscribers">612</PreviewText>
            </span>
            <span className="flex items-center gap-1">
              <SquarePlayIcon size={12} />{' '}
              <PreviewText label="Videos">48</PreviewText>
            </span>
          </p>
        </div>
        <div className="col-span-full @xl:col-start-2">
          <p className="text-mock-dim mt-3">
            <PreviewText label="Channel description">
              building slopnet in sf
            </PreviewText>{' '}
            <span className="text-mock-ink font-medium">...more</span>
          </p>
          <p className="mt-3 flex flex-wrap items-center gap-x-1">
            <span className="text-mock-link flex items-center gap-1">
              <Link2Icon size={14} />{' '}
              <PreviewText label="Website">slopnet.com</PreviewText>
            </span>
            <span className="font-medium">
              and <PreviewText label="Additional links">2</PreviewText> more
              links
            </span>
          </p>
          <SubscribeButton className="mt-3.5 @max-xl:w-full @max-xl:justify-center" />
        </div>
      </div>
      <div className="border-mock-line text-mock-dim mt-1 flex h-12 gap-6 overflow-hidden border-b text-base/5.5 font-medium">
        <span className="text-mock-ink border-mock-ink border-b-2 py-3">
          Home
        </span>
        <span className="py-3">Videos</span>
        <span className="py-3">Shorts</span>
        <span className="py-3 @max-sm:hidden">Playlists</span>
        <span className="py-3 @max-md:hidden">Posts</span>
      </div>
      <div className="mt-6 grid gap-4 @xl:grid-cols-3">
        {channelVideos.map(({ title, length, variant }, index) => (
          <div key={title} className={cn(index > 0 && '@max-xl:hidden')}>
            <Thumbnail variant={variant} length={length} />
            <p className="mt-2 text-sm/5 font-medium">
              <PreviewText label="Video title">{title}</PreviewText>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

interface ThumbnailProps {
  variant: number;
  length: string;
}

function Thumbnail({ variant, length }: ThumbnailProps) {
  return (
    <div className="relative overflow-hidden rounded-xl">
      <Picture className="aspect-video" variant={variant} />
      <span className="absolute right-2 bottom-2 rounded-[4px] bg-black/70 px-1 text-xs/4.5 font-medium text-white">
        <PreviewText label="Duration">{length}</PreviewText>
      </span>
    </div>
  );
}

interface VideoCardProps extends ThumbnailProps {
  avatar: ReactNode;
  title: string;
  channel: ReactNode;
  views: string;
  age: string;
}

function VideoCard({
  avatar,
  title,
  channel,
  views,
  age,
  ...thumbnail
}: VideoCardProps) {
  return (
    <div>
      <Thumbnail {...thumbnail} />
      <div className="mt-3 flex gap-2">
        {avatar}
        <div className="min-w-0 flex-1">
          <p className="line-clamp-2 text-base/5.5 font-medium">
            <PreviewText label="Video title">{title}</PreviewText>
          </p>
          <p className="text-mock-dim mt-0.5 text-sm/5">
            <PreviewText label="Channel">{channel}</PreviewText>
          </p>
          <p className="text-mock-dim flex items-center gap-1 text-sm/5">
            <PlayIcon size={12} />{' '}
            <PreviewText label="Views" field={title}>
              {views}
            </PreviewText>
            <span className="ml-1.5">{age}</span>
          </p>
        </div>
        <EllipsisVerticalIcon size={24} />
      </div>
    </div>
  );
}

function VisitorVideo() {
  return (
    <VideoCard
      avatar={<Avatar size={avatars.home.size} />}
      variant={2}
      length="18:35"
      title={VIDEO_TITLE}
      channel={<DisplayName />}
      views="1.2K"
      age="6h ago"
    />
  );
}

function Home() {
  const { size } = avatars.home;

  return (
    <div className="grid gap-x-4 gap-y-8 px-4 py-4 @xl:grid-cols-2 @2xl:px-6 @2xl:py-6">
      <VisitorVideo />
      <VideoCard
        avatar={<Stranger size={size} tone={3} />}
        variant={3}
        length="42:10"
        title="Night trains across four countries"
        channel="Slow Atlas"
        views="318K"
        age="5d ago"
      />
      <VideoCard
        avatar={<Stranger size={size} tone={4} />}
        variant={1}
        length="9:27"
        title="How to read the wind from the shore"
        channel="Harbor School"
        views="54K"
        age="3w ago"
      />
      <VideoCard
        avatar={<Stranger size={size} tone={1} />}
        variant={5}
        length="27:44"
        title="800 miles of desert with one spare tire"
        channel="Maren Drives"
        views="1.1M"
        age="1y ago"
      />
    </div>
  );
}

function Watch() {
  return (
    <div className="mx-auto max-w-[760px] px-4 py-4 @2xl:py-6">
      <div className="relative overflow-hidden rounded-xl">
        <Picture className="aspect-video" variant={2} />
        <span className="absolute inset-x-3 bottom-3 h-1 rounded-full bg-white/40">
          <span className="from-mock-accent block h-full w-1/3 rounded-full bg-linear-to-r from-80% to-[#ff2791]" />
        </span>
      </div>
      <p className="font-mock-display mt-3 text-xl/7 font-semibold">
        <PreviewText label="Video title">{VIDEO_TITLE}</PreviewText>
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <Avatar size={avatars.watch.size} />
        <div>
          <Name className="block text-base/5.5 font-medium">
            <DisplayName />
          </Name>
          <Meta className="block leading-4.5">
            <PreviewText label="Subscribers">612</PreviewText> subscribers
          </Meta>
        </div>
        <SubscribeButton className="ml-3 @max-sm:ml-auto" />
        <div className="flex gap-2 text-sm font-medium @xl:ml-auto">
          <span className="bg-mock-fill flex h-10 items-center rounded-full">
            <span className="border-mock-line flex items-center gap-2 border-r px-4">
              <ThumbsUpIcon size={24} />{' '}
              <PreviewText label="Likes">94</PreviewText>
            </span>
            <span className="px-4">
              <ThumbsDownIcon size={24} />
            </span>
          </span>
          <span className="bg-mock-fill grid size-10 place-items-center rounded-full">
            <ForwardIcon size={24} />
          </span>
          <span className="bg-mock-fill grid size-10 place-items-center rounded-full">
            <BookmarkIcon size={24} />
          </span>
        </div>
      </div>
      <div className="bg-mock-fill mt-3 rounded-xl p-3 text-sm/5">
        <p className="font-medium">
          <PreviewText label="Views" field={VIDEO_TITLE}>
            1.2K
          </PreviewText>{' '}
          views&ensp;6h ago
        </p>
        <p>
          <PreviewText label="Video description">
            six founders, one cabin, zero cell service.
          </PreviewText>{' '}
          <span className="font-medium">...more</span>
        </p>
      </div>
    </div>
  );
}

function Comments() {
  return (
    <div className="mx-auto max-w-[760px] px-4 py-6">
      <p className="mb-6 flex items-center gap-8 text-xl/7 font-bold">
        <PreviewText label="Comments">128</PreviewText> Comments
        <span className="flex items-center gap-2 text-sm font-medium">
          <ArrowDownWideNarrowIcon size={22} /> Sort by
        </span>
      </p>
      <div className="flex flex-col gap-5">
        <Comment name="@oakandash" tone={2} time="5 hours ago" likes="41">
          Who’s taking a sales call in the sauna at 4:12?
        </Comment>
        <Comment time="4 hours ago" likes="63" replies="2 replies">
          <PreviewText label="Comment">
            our CTO. only spot with wifi.
          </PreviewText>
        </Comment>
        <Comment
          name="@lenabuilds"
          tone={1}
          time="3 hours ago"
          likes="7"
          isReply
        >
          Did he close?
        </Comment>
        <Comment time="2 hours ago" likes="12" isReply>
          <PreviewText label="Reply">they want a free trial.</PreviewText>
        </Comment>
      </div>
    </div>
  );
}

interface CommentProps {
  name?: string;
  tone?: number;
  time: string;
  likes: string;
  isReply?: boolean;
  replies?: string;
  children: ReactNode;
}

function Comment({
  name,
  tone,
  time,
  likes,
  isReply,
  replies,
  children
}: CommentProps) {
  const { size } = isReply ? avatars.reply : avatars.comment;

  return (
    <div className={cn('flex gap-4', isReply && 'pl-13')}>
      {name ? <Stranger size={size} tone={tone} /> : <Avatar size={size} />}
      <div className="min-w-0 flex-1 text-sm/5">
        <p>
          {name ? (
            <span className="text-[13px] font-medium">
              <PreviewText label="Name">{name}</PreviewText>
            </span>
          ) : (
            <span className="bg-mock-dim text-mock-surface rounded-full px-1.5 py-0.5 text-xs font-medium">
              @<Username />
            </span>
          )}{' '}
          <Meta>{time}</Meta>
        </p>
        <div className="mt-0.5">
          <PreviewText label="Comment">{children}</PreviewText>
        </div>
        <p className="mt-2 flex items-center gap-2">
          <ThumbsUpIcon size={17} />
          <Meta>
            <PreviewText label="Comment likes" field={`${name}-${time}`}>
              {likes}
            </PreviewText>
          </Meta>
          <ThumbsDownIcon size={17} className="ml-2" />
          <span className="ml-4 text-xs font-medium">Reply</span>
        </p>
        {replies && (
          <p className="text-mock-link mt-3 flex items-center gap-1.5 font-medium">
            <ChevronUpIcon size={18} />{' '}
            <PreviewText label="Replies">{replies}</PreviewText>
          </p>
        )}
      </div>
    </div>
  );
}

const chat = [
  { name: '@oakandash', tone: 2, text: 'made it just in time' },
  { name: '@lenabuilds', tone: 1, text: 'sauna cam when' },
  { name: '@slowatlas', tone: 3, text: 'hello from Porto' }
];

function LiveChat() {
  const { liveChat } = avatars;

  return (
    <div className="px-4 py-6 @xl:py-10">
      <div className="border-mock-line mx-auto max-w-[400px] rounded-xl border text-[13px]/4">
        <p className="border-mock-line flex items-center gap-1.5 border-b px-4 py-3.5 text-base font-medium">
          Top chat <ChevronDownIcon size={18} />
        </p>
        <div className="py-2">
          {chat.map(({ name, tone, text }) => (
            <ChatLine
              key={name}
              avatar={<Stranger size={liveChat.size} tone={tone} />}
              name={name}
            >
              {text}
            </ChatLine>
          ))}
          <ChatLine
            avatar={<Avatar size={liveChat.size} />}
            name={
              <>
                @<Username />
              </>
            }
          >
            <PreviewText label="Chat message">
              back in sf. shipping calendar sync live. please stop booking demos
              for the next hour.
            </PreviewText>
          </ChatLine>
          <ChatLine
            avatar={<Stranger size={liveChat.size} tone={4} />}
            name="@harborschool"
          >
            just booked one
          </ChatLine>
        </div>
        <p className="border-mock-line flex items-center gap-4 border-t px-6 py-3">
          <Avatar size={liveChat.size} />
          <span className="bg-mock-fill text-mock-dim flex-1 rounded-full px-4 py-2.5 text-sm/5">
            Chat...
          </span>
        </p>
      </div>
    </div>
  );
}

interface ChatLineProps {
  avatar: ReactNode;
  name: ReactNode;
  children: ReactNode;
}

function ChatLine({ avatar, name, children }: ChatLineProps) {
  return (
    <div className="flex gap-4 px-6 py-1">
      {avatar}
      <p className="py-1">
        <span className="text-mock-dim mr-2 font-medium">
          <PreviewText label="Name">{name}</PreviewText>
        </span>
        <PreviewText label="Chat message">{children}</PreviewText>
      </p>
    </div>
  );
}

export function YoutubeGlance() {
  return (
    <div className="p-3">
      <VisitorVideo />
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
