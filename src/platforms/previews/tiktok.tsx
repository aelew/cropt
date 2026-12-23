import {
  Bookmark,
  Ellipsis,
  Forward,
  Heart,
  MessageCircleMore,
  Music,
  Play,
  Plus,
  Repeat2,
  Rows3,
  UserPlus
} from 'lucide-react';
import type { ReactNode } from 'react';

import { Avatar } from '@/components/avatar';
import { Meta, Name, Picture, Stranger } from '../mock';
import { tiktok } from '../specs';
import type { PreviewView } from '../types';

const { avatars } = tiktok;

function Profile() {
  return (
    <div className="px-4 py-6 @2xl:px-8 @2xl:py-9">
      <div className="flex gap-5 @max-xl:flex-col @xl:gap-7">
        <Avatar size={avatars.profile.size} />
        <div className="min-w-0 text-base/5.25">
          <p className="flex items-center">
            {/* profile names use the tighter display cut */}
            <Name className="text-2xl/[30px] font-bold [font-variation-settings:'opsz'_36]">
              Your Name
            </Name>
            <span className="bg-mock-line mx-3 h-4 w-px" />
            <span className="text-mock-dim">yourname</span>
          </p>
          <p className="mt-1.5 flex flex-wrap gap-x-5">
            <Stat count="305">Following</Stat>
            <Stat count="612">Followers</Stat>
            <Stat count="4.8K">Likes</Stat>
          </p>
          <div className="mt-3.5 flex flex-wrap gap-3 font-semibold">
            <span className="bg-mock-accent flex h-11 w-27 items-center justify-center rounded-full text-white">
              Follow
            </span>
            <span className="bg-mock-fill flex h-11 items-center rounded-full px-4">
              Message
            </span>
            <span className="bg-mock-fill grid size-11 place-items-center rounded-full">
              <UserPlus size={20} aria-hidden />
            </span>
            <span className="bg-mock-fill grid size-11 place-items-center rounded-full @max-sm:hidden">
              <Forward size={20} aria-hidden />
            </span>
          </div>
          <p className="mt-3.5">Small walks, no filter</p>
        </div>
      </div>
      <div className="border-mock-line text-mock-dim mt-6 flex gap-9 border-b text-lg/6 font-medium @max-xl:justify-around @max-xl:gap-2">
        <Tab
          icon={<Rows3 size={20} aria-hidden className="rotate-90" />}
          isActive
        >
          Videos
        </Tab>
        <Tab icon={<Repeat2 size={20} aria-hidden />}>Reposts</Tab>
        <Tab icon={<Heart size={20} aria-hidden />}>Liked</Tab>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2 @xl:gap-4 @2xl:grid-cols-4">
        {['1.2K', '860', '4,031', '612'].map((plays, index) => (
          <div
            key={plays}
            className="relative overflow-hidden rounded last:@max-2xl:hidden"
          >
            <Picture variant={index + 1} className="aspect-[3/4]" />
            <span className="absolute inset-x-0 bottom-0 flex items-center gap-1 bg-linear-to-t from-black/55 px-2.5 pt-6 pb-2 text-sm font-semibold text-white">
              <Play size={15} aria-hidden /> {plays}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface StatProps {
  count: string;
  children: ReactNode;
}

function Stat({ count, children }: StatProps) {
  return (
    <span>
      <b className="mr-1 font-bold">{count}</b> {children}
    </span>
  );
}

interface TabProps {
  icon: ReactNode;
  isActive?: boolean;
  children: ReactNode;
}

function Tab({ icon, isActive, children }: TabProps) {
  return (
    <span
      className={`-mb-px flex items-center gap-1.5 px-2 pb-3 ${isActive ? 'text-mock-ink border-mock-ink border-b-2 font-semibold' : ''}`}
    >
      {icon}
      {children}
    </span>
  );
}

const actions = [
  { Icon: Heart, count: '1,204' },
  { Icon: MessageCircleMore, count: '38' },
  { Icon: Bookmark, count: '96' },
  { Icon: Forward, count: '17' }
];

function Video() {
  return (
    <div className="flex items-end justify-center gap-3 px-3 py-6 @xl:gap-5 @xl:py-8">
      <div className="relative w-full max-w-80 overflow-hidden rounded-2xl">
        <Picture className="aspect-[9/16]" variant={2} />
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/60 px-4 pt-20 pb-4 text-sm/5 text-white">
          <Name className="block text-base/6">yourname</Name>
          <p>Morning walk, no filter</p>
          <p className="mt-1 flex items-center gap-1.5">
            <Music size={14} aria-hidden /> original sound - yourname
          </p>
        </div>
      </div>
      <div className="flex shrink-0 flex-col items-center">
        <span className="relative mb-6 block">
          <Avatar size={avatars.video.size} />
          <span className="bg-mock-accent absolute -bottom-2.5 left-1/2 grid size-6 -translate-x-1/2 place-items-center rounded-full text-white">
            <Plus size={15} strokeWidth={3} aria-hidden />
          </span>
        </span>
        {actions.map(({ Icon, count }) => (
          <span key={count} className="mb-2 flex flex-col items-center gap-1.5">
            <span className="bg-mock-fill grid size-12 place-items-center rounded-full">
              <Icon size={24} fill="currentColor" aria-hidden />
            </span>
            <Meta className="font-bold">{count}</Meta>
          </span>
        ))}
      </div>
    </div>
  );
}

function Comments() {
  return (
    <div className="mx-auto max-w-[544px] px-4 py-6">
      <p className="mb-5 font-bold">38 comments</p>
      <div className="flex flex-col gap-5">
        <Comment name="wanda.walks" tone={1} time="4h" likes="52">
          I could watch this for an hour
        </Comment>
        <VisitorThread />
        <Comment name="petros_k" tone={2} time="1h" likes="6">
          Where do you find these places
        </Comment>
      </div>
    </div>
  );
}

function VisitorThread() {
  return (
    <div className="flex flex-col gap-4">
      <Comment time="3h" likes="118">
        The ending got me
      </Comment>
      <Comment name="wanda.walks" tone={1} time="3h" likes="9" isReply>
        Every single time
      </Comment>
      <Comment time="2h" likes="4" isReply>
        Glad it is not just me
      </Comment>
    </div>
  );
}

interface CommentProps {
  /** Left out for the visitor. */
  name?: string;
  tone?: number;
  time: string;
  likes: string;
  isReply?: boolean;
  children: ReactNode;
}

function Comment({ name, tone, time, likes, isReply, children }: CommentProps) {
  const { size } = isReply ? avatars.reply : avatars.comment;

  return (
    <div className={`flex ${isReply ? 'gap-2 pl-13' : 'gap-3'}`}>
      {name ? <Stranger size={size} tone={tone} /> : <Avatar size={size} />}
      <div className="min-w-0 flex-1">
        <p className="text-mock-dim text-sm/4.5 font-medium">
          {name ?? 'yourname'}
        </p>
        <p className="mt-0.5 text-base/5.25">{children}</p>
        <p className="text-mock-dim mt-1.5 flex items-center gap-4 text-sm/4.5">
          <span>{time}</span>
          <span>Reply</span>
          <span className="ml-auto flex items-center gap-1">
            <Heart size={18} aria-hidden /> {likes}
          </span>
        </p>
      </div>
    </div>
  );
}

const threads = [
  { name: 'Wanda', text: 'Shared a video', time: '10:20', tone: 1 },
  { name: 'Petros K', text: 'Which bridge was it?', time: '12/21', tone: 2 },
  { name: 'Sun-hee', text: 'Haha yes', time: '12/19', tone: 0 }
];

function Messages() {
  const { inbox, message } = avatars;

  return (
    <div className="grid @2xl:grid-cols-[19rem_1fr]">
      <div className="border-mock-line @2xl:border-r">
        <p className="px-5 pt-5 pb-3 text-2xl/8 font-bold">Messages</p>
        <div className="bg-mock-fill flex items-center gap-3 px-5 py-2.5">
          <Avatar size={inbox.size} />
          <Thread
            name="Your Name"
            text="You have to see this one"
            time="9:41"
          />
        </div>
        {threads.map(({ tone, ...thread }) => (
          <div
            key={thread.name}
            className="flex items-center gap-3 px-5 py-2.5"
          >
            <Stranger size={inbox.size} tone={tone} />
            <Thread {...thread} />
          </div>
        ))}
      </div>
      <div className="border-mock-line flex flex-col @max-2xl:border-t">
        <div className="border-mock-line flex items-center gap-3 border-b px-5 py-3">
          <Avatar size={inbox.size} />
          <div>
            <Name className="block text-lg/6">Your Name</Name>
            <Meta className="text-sm">@yourname</Meta>
          </div>
          <Ellipsis size={24} aria-hidden className="ml-auto" />
        </div>
        <div className="mt-auto flex flex-col gap-4 px-5 pt-8 pb-6">
          <Meta className="text-center">Today 9:38</Meta>
          <div className="flex items-start gap-3">
            <Avatar size={message.size} />
            <p className="bg-mock-fill rounded-xl rounded-tl-xs px-3 py-2">
              You have to see this one
            </p>
          </div>
          <div className="flex items-start justify-end gap-3">
            <p className="bg-mock-accent rounded-xl rounded-tr-xs px-3 py-2 text-white">
              Watching now
            </p>
            <Stranger size={message.size} tone={3} />
          </div>
        </div>
      </div>
    </div>
  );
}

interface ThreadProps {
  name: string;
  text: string;
  time: string;
}

function Thread({ name, text, time }: ThreadProps) {
  return (
    <div className="min-w-0 flex-1">
      <Name className="block truncate text-base/5.5">{name}</Name>
      <p className="text-mock-dim flex gap-2 text-sm/5">
        <span className="min-w-0 truncate">{text}</span>
        <span className="shrink-0">{time}</span>
      </p>
    </div>
  );
}

export function TiktokGlance() {
  return (
    <div className="px-4 py-5">
      <VisitorThread />
    </div>
  );
}

export const tiktokViews: Array<PreviewView> = [
  { id: 'profile', label: 'Profile', Component: Profile },
  { id: 'video', label: 'Video', Component: Video },
  { id: 'comments', label: 'Comments', Component: Comments },
  { id: 'messages', label: 'Messages', Component: Messages }
];
