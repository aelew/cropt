import {
  BookmarkIcon,
  EllipsisIcon,
  ForwardIcon,
  HeartIcon,
  HeartOffIcon,
  MessageCircleMoreIcon,
  PauseIcon,
  PlayIcon,
  Repeat2Icon,
  Rows3Icon,
  UserPlusIcon,
  Volume2Icon
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

import { Avatar } from '@/components/avatar';
import { cn } from '@/lib/utils';
import { DisplayName, Username } from '../identity';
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
            {/* use the display optical size to match TikTok profile names */}
            <Name className="text-2xl/[30px] font-bold [font-variation-settings:'opsz'_36]">
              <DisplayName />
            </Name>
            <span className="bg-mock-line mx-3 h-4 w-px" />
            <span className="text-mock-dim">
              <Username />
            </span>
          </p>
          <p className="text-mock-strong mt-1.5 flex flex-wrap gap-x-5 @max-sm:justify-between @max-sm:gap-x-1 @max-sm:text-sm @max-xs:text-xs">
            <Stat count="305">Following</Stat>
            <Stat count="612">Followers</Stat>
            <Stat count="4.8K">Likes</Stat>
          </p>
          <div className="text-mock-strong mt-3.5 flex flex-wrap gap-3 font-medium tracking-[0.03px]">
            <span className="bg-mock-accent flex h-11 w-27 items-center justify-center rounded-full text-white">
              Follow
            </span>
            <span className="bg-mock-fill flex h-11 items-center rounded-full px-4">
              Message
            </span>
            <RoundButton Icon={UserPlusIcon} className="@max-xs:hidden" />
            <RoundButton Icon={ForwardIcon} className="@max-[580px]:hidden" />
            <RoundButton Icon={EllipsisIcon} className="@max-[680px]:hidden" />
          </div>
          <p className="mt-3.5">day 83 of building in sf</p>
        </div>
      </div>
      <div className="border-mock-line text-mock-dim mt-5 flex border-b text-base/6 font-semibold @max-[688px]:justify-around @xl:text-lg/6">
        <Tab
          icon={<Rows3Icon size={20} aria-hidden className="rotate-90" />}
          isActive
        >
          Videos
        </Tab>
        <Tab icon={<Repeat2Icon size={20} aria-hidden />}>Reposts</Tab>
        <span className="@max-[688px]:hidden">
          <Tab icon={<BookmarkIcon size={20} aria-hidden />}>Favorites</Tab>
        </span>
        <Tab icon={<HeartOffIcon size={20} aria-hidden />}>Liked</Tab>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2 @xl:gap-4 @2xl:grid-cols-4">
        {['1.2K', '860', '4.1K', '612'].map((plays, index) => (
          <div
            key={plays}
            className="relative overflow-hidden rounded last:@max-2xl:hidden"
          >
            <Picture variant={index + 1} className="aspect-[3/4]" />
            <span className="absolute inset-x-0 bottom-0 flex items-center gap-1 bg-linear-to-t from-black/55 px-2.5 pt-6 pb-2 text-sm font-semibold text-white">
              <PlayIcon size={15} aria-hidden /> {plays}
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
      <b className="mr-0.5 font-bold">{count}</b> {children}
    </span>
  );
}

interface RoundButtonProps {
  Icon: LucideIcon;
  className: string;
}

function RoundButton({ Icon, className }: RoundButtonProps) {
  return (
    <span
      className={cn(
        'bg-mock-fill grid size-11 place-items-center rounded-full',
        className
      )}
    >
      <Icon size={20} aria-hidden />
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
      className={cn(
        '-mb-px flex h-11 items-center gap-1 @[688px]:px-8 @max-xs:[&>svg]:hidden',
        isActive && 'text-mock-ink border-mock-ink border-b-2'
      )}
    >
      {icon}
      {children}
    </span>
  );
}

const actions = [
  { Icon: HeartIcon, count: '1.2K' },
  { Icon: MessageCircleMoreIcon, count: '38' },
  { Icon: BookmarkIcon, count: '96' },
  { Icon: ForwardIcon, count: '17' }
];

function Video() {
  return (
    <div className="p-4 @max-xs:p-2">
      <div className="relative mx-auto max-w-[720px] overflow-hidden rounded-[12px] bg-black text-white">
        <Picture className="h-[min(135cqw,560px)]" variant={2} />
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 to-transparent px-5 pt-36 pr-16 pb-20 @max-xs:pl-3">
          <div className="flex items-center gap-2 font-medium">
            <Avatar size={avatars.video.size} />
            <span className="truncate text-[17px]/5.5">
              <Username />
            </span>
            <span className="bg-mock-accent rounded-full px-2 text-[13px]/7 tracking-[0.126px]">
              Follow
            </span>
          </div>
          <p className="mt-3 text-sm/4.5 tracking-[0.094px]">
            POV your seed round hit and you’re still splitting a 2 bed with 5
            guys
          </p>
        </div>
        <div className="absolute right-6 bottom-18 flex flex-col items-center gap-2.5">
          {actions.map(({ Icon, count }) => (
            <span
              key={count}
              className="flex flex-col items-center gap-1.5 text-xs/4 font-bold text-white/75"
            >
              <Icon
                size={20}
                fill="currentColor"
                aria-hidden
                className="text-white"
              />
              {count}
            </span>
          ))}
        </div>
        <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 border-t border-white/40 pt-2.5 text-sm/4.5">
          <PauseIcon size={20} fill="currentColor" aria-hidden /> 00:06 / 00:24
          <Volume2Icon size={20} aria-hidden className="ml-auto" />
        </div>
      </div>
    </div>
  );
}

function Comments() {
  return (
    <div className="py-4">
      <div className="bg-mock-raised mx-auto max-w-96 rounded-[12px] px-3 pb-6">
        <div className="border-mock-line text-mock-dim mb-3 flex h-12 items-center gap-6 border-b px-4 text-[15px]/5 font-medium tracking-[0.06px]">
          <span className="text-mock-strong">Comments</span>
          <span>Related</span>
        </div>
        <p className="text-center text-sm/5.25 font-medium">38 comments</p>
        <div className="flex flex-col gap-6">
          <Comment name="wanda.walks" tone={1} time="4h" likes="52">
            is that a bunk bed in the kitchen
          </Comment>
          <VisitorThread />
          <Comment name="petros_k" tone={2} time="1h" likes="6">
            how much is rent
          </Comment>
        </div>
      </div>
    </div>
  );
}

function VisitorThread() {
  return (
    <div className="flex flex-col gap-4">
      <Comment time="3h" likes="118">
        $2400 each
      </Comment>
      <Comment name="wanda.walks" tone={1} time="3h" likes="9" isReply>
        for the top bunk??
      </Comment>
      <Comment time="2h" likes="4" isReply>
        bottom is 2800
      </Comment>
    </div>
  );
}

interface CommentProps {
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
    <div className={cn('flex gap-2', isReply && 'pl-13')}>
      {name ? <Stranger size={size} tone={tone} /> : <Avatar size={size} />}
      <div className="min-w-0 flex-1">
        <p className="text-mock-strong text-[13px]/5.25 font-medium tracking-[0.126px]">
          {name ?? <Username />}
        </p>
        <p className="text-mock-strong mt-1.5 text-[15px]/[22.5px] font-[478]">
          {children}
        </p>
        <p className="text-mock-dim mt-1.5 flex items-center gap-3 text-sm/5.25">
          <span className="text-[13px] opacity-[0.667]">{time}</span>
          <span className={cn('font-medium', isReply && 'text-[13px]')}>
            Reply
          </span>
          <span className="ml-auto flex items-center gap-1">
            <HeartIcon size={20} aria-hidden /> {likes}
          </span>
        </p>
      </div>
    </div>
  );
}

const threads = [
  { name: 'Wanda', text: 'Shared a video', time: '10:20', tone: 1 },
  { name: 'Petros K', text: 'Utilities included?', time: '12/21', tone: 2 },
  { name: 'Sun-hee', text: 'Haha yes', time: '12/19', tone: 0 }
];

function Messages() {
  const { inbox, message } = avatars;

  return (
    <div className="grid grid-cols-1 @2xl:grid-cols-[19rem_1fr]">
      <div className="border-mock-line @2xl:border-r">
        <p className="px-5 pt-5 pb-3 text-2xl/8 font-bold">Messages</p>
        <div className="bg-mock-fill flex items-center gap-3 px-5 py-2.5">
          <Avatar size={inbox.size} />
          <Thread
            name={<DisplayName />}
            text="found our hacker house"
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
            <Name className="block text-lg/6">
              <DisplayName />
            </Name>
            <Meta className="text-sm">
              @<Username />
            </Meta>
          </div>
          <EllipsisIcon size={24} aria-hidden className="ml-auto" />
        </div>
        <div className="mt-auto flex flex-col gap-4 px-5 pt-8 pb-6">
          <Meta className="text-center">Today 9:38</Meta>
          <div className="flex items-start gap-3">
            <Avatar size={message.size} />
            <p className="bg-mock-fill rounded-xl rounded-tl-xs px-3 py-2">
              found our hacker house
            </p>
          </div>
          <div className="flex items-start justify-end gap-3">
            <p className="bg-mock-accent rounded-xl rounded-tr-xs px-3 py-2 text-white">
              dibs on the pantry
            </p>
            <Stranger size={message.size} tone={3} />
          </div>
        </div>
      </div>
    </div>
  );
}

interface ThreadProps {
  name: ReactNode;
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
    <div className="bg-mock-raised px-3 py-5">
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
