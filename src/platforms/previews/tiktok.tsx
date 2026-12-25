import { cn } from 'cn';
import {
  BookmarkIcon,
  Columns3Icon,
  EllipsisIcon,
  ForwardIcon,
  HeartIcon,
  HeartOffIcon,
  MessageCircleMoreIcon,
  PauseIcon,
  PlayIcon,
  Repeat2Icon,
  UserPlusIcon,
  Volume2Icon
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

import { Avatar } from '@/components/avatar';
import { DisplayName, PreviewText, Username } from '../identity';
import { Meta, Name, Picture, Stranger } from '../mock';
import { tiktok } from '../specs';
import type { PreviewView } from '../types';

const { avatars } = tiktok;

const dimIcon =
  'text-black opacity-48 mock-dark:text-white mock-dark:opacity-60';
const inkIcon = 'mock-dark:text-white mock-dark:opacity-90';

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
          <p className="mt-3.5">
            <PreviewText label="Bio">day 83 of building in sf</PreviewText>
          </p>
        </div>
      </div>
      <div className="border-mock-line text-mock-dim mt-5 flex border-b text-base/6 font-semibold @max-[688px]:justify-around @xl:text-lg/6">
        <Tab Icon={Columns3Icon} isActive>
          Videos
        </Tab>
        <Tab Icon={Repeat2Icon}>Reposts</Tab>
        <span className="@max-[688px]:hidden">
          <Tab Icon={BookmarkIcon}>Favorites</Tab>
        </span>
        <Tab Icon={HeartOffIcon}>Liked</Tab>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2 @xl:gap-4 @2xl:grid-cols-4">
        {['1.2K', '860', '4.1K', '612'].map((plays, index) => (
          <div
            key={plays}
            className="relative overflow-hidden rounded last:@max-2xl:hidden"
          >
            <Picture variant={index + 1} className="aspect-[3/4]" />
            <span className="absolute inset-x-0 bottom-0 flex items-center gap-1 bg-linear-to-t from-black/55 px-2.5 pt-6 pb-2 text-sm font-semibold text-white">
              <PlayIcon size={15} />{' '}
              <PreviewText label="Plays" field={`plays-${index}`}>
                {plays}
              </PreviewText>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface StatProps {
  count: string;
  children: string;
}

function Stat({ count, children }: StatProps) {
  return (
    <span>
      <b className="mr-0.5">
        <PreviewText label={children}>{count}</PreviewText>
      </b>{' '}
      {children}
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
      <Icon size={20} />
    </span>
  );
}

interface TabProps {
  Icon: LucideIcon;
  isActive?: boolean;
  children: ReactNode;
}

function Tab({ Icon, isActive, children }: TabProps) {
  return (
    <span
      className={cn(
        '-mb-px flex h-11 items-center gap-1 @[688px]:px-8 @max-xs:[&>svg]:hidden',
        isActive && 'text-mock-ink border-mock-ink border-b-2'
      )}
    >
      <Icon size={20} className={isActive ? inkIcon : dimIcon} />
      {children}
    </span>
  );
}

const actions = [
  { Icon: HeartIcon, label: 'Video likes', count: '1.2K' },
  { Icon: MessageCircleMoreIcon, label: 'Comments', count: '38' },
  { Icon: BookmarkIcon, label: 'Saves', count: '96' },
  { Icon: ForwardIcon, label: 'Shares', count: '17' }
];

function Video() {
  return (
    <div className="p-4 @max-xs:p-2">
      <div className="relative mx-auto max-w-[720px] overflow-hidden rounded-[12px] bg-black text-white">
        <Picture className="h-[min(135cqw,560px)]" variant={2} />
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 px-5 pt-36 pr-16 pb-20 @max-xs:pl-3">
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
            <PreviewText label="Caption">
              POV your seed round hit and you’re still splitting a 2 bed with 5
              guys
            </PreviewText>
          </p>
        </div>
        <div className="absolute right-6 bottom-18 flex flex-col items-center gap-2.5">
          {actions.map(({ Icon, count, label }) => (
            <span
              key={count}
              className="flex flex-col items-center gap-1.5 text-xs/4 font-bold text-white/75"
            >
              <Icon size={20} fill="currentColor" className="text-white" />
              <PreviewText label={label}>{count}</PreviewText>
            </span>
          ))}
        </div>
        <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 border-t border-white/40 pt-2.5 text-sm/4.5">
          <PauseIcon size={20} fill="currentColor" /> 00:06 / 00:24
          <Volume2Icon size={20} className="ml-auto" />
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
        <p className="text-center text-sm/5.25 font-medium">
          <PreviewText label="Comments">38</PreviewText> comments
        </p>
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
        <PreviewText label="Comment">$2400 each</PreviewText>
      </Comment>
      <Comment name="wanda.walks" tone={1} time="3h" likes="9" isReply>
        for the top bunk??
      </Comment>
      <Comment time="2h" likes="4" isReply>
        <PreviewText label="Reply">bottom is 2800</PreviewText>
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
          {name ? <PreviewText label="Name">{name}</PreviewText> : <Username />}
        </p>
        <p className="text-mock-strong mt-1.5 text-[15px]/[22.5px] font-[478]">
          <PreviewText label="Comment">{children}</PreviewText>
        </p>
        <p className="text-mock-dim mt-1.5 flex items-center gap-3 text-sm/5.25">
          <span className="text-[13px] opacity-[0.667]">{time}</span>
          <span className={cn('font-medium', isReply && 'text-[13px]')}>
            Reply
          </span>
          <span className="ml-auto flex items-center gap-1">
            <HeartIcon size={20} className={dimIcon} />{' '}
            <PreviewText label="Comment likes" field={`${name}-${time}`}>
              {likes}
            </PreviewText>
          </span>
        </p>
      </div>
    </div>
  );
}

const threads = [
  { name: 'Wanda', text: 'Shared a video', time: '9:20', tone: 1 },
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
            text={
              <PreviewText label="Message">found our hacker house</PreviewText>
            }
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
          <EllipsisIcon size={24} className={cn(inkIcon, 'ml-auto')} />
        </div>
        <div className="mt-auto flex flex-col gap-4 px-5 pt-8 pb-6">
          <Meta className="text-center">Today 9:38</Meta>
          <div className="flex items-start gap-3">
            <Avatar size={message.size} />
            <p className="bg-mock-fill rounded-xl rounded-tl-xs px-3 py-2">
              <PreviewText label="Message">found our hacker house</PreviewText>
            </p>
          </div>
          <div className="flex items-start justify-end gap-3">
            <p className="bg-mock-accent rounded-xl rounded-tr-xs px-3 py-2 text-white">
              <PreviewText label="Message">dibs on the pantry</PreviewText>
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
  text: ReactNode;
  time: string;
}

function Thread({ name, text, time }: ThreadProps) {
  return (
    <div className="min-w-0 flex-1">
      <Name className="block truncate text-base/5.5">
        <PreviewText label="Name">{name}</PreviewText>
      </Name>
      <p className="text-mock-dim flex gap-2 text-sm/5">
        <span className="truncate">
          <PreviewText label="Message">{text}</PreviewText>
        </span>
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
