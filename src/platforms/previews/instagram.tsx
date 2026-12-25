import { cn } from 'cn';
import {
  BookmarkIcon,
  EllipsisIcon,
  Grid3x3Icon,
  HeartIcon,
  ImagesIcon,
  InfoIcon,
  MessageCircleIcon,
  PhoneIcon,
  Repeat2Icon,
  SmileIcon,
  SquareUserIcon,
  UserPlusIcon,
  VideoIcon
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { createContext, use, useState } from 'react';
import type { ReactNode } from 'react';

import { Avatar } from '@/components/avatar';
import { DisplayName, PreviewText, Username } from '../identity';
import { Meta, Name, Picture, Stranger } from '../mock';
import { instagram } from '../specs';
import type { PreviewView } from '../types';

const { avatars } = instagram;

const ringModes = {
  active: {
    background:
      'bg-[conic-gradient(from_200deg,#fdc83c,#f5503f,#d32c9b,#9b36c9,#fdc83c)]',
    next: 'inactive',
    action: 'Make story ring inactive'
  },
  inactive: {
    background: 'bg-mock-line mock-dark:bg-[#212328]',
    next: 'off',
    action: 'Hide story ring'
  },
  off: {
    background: 'bg-transparent',
    next: 'active',
    action: 'Show active story ring'
  }
} as const;

type RingMode = keyof typeof ringModes;

const StoryRingContext = createContext<{
  mode: RingMode;
  cycle: () => void;
} | null>(null);

export function StoryRingProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<RingMode>('active');
  const cycle = () => setMode((current) => ringModes[current].next);

  return (
    <StoryRingContext value={{ mode, cycle }}>{children}</StoryRingContext>
  );
}

function StoryRing({
  children,
  className
}: {
  children: ReactNode;
  className: string;
}) {
  const ring = use(StoryRingContext);
  const { background, action } = ringModes[ring?.mode ?? 'active'];
  const classes = cn('shrink-0 rounded-full', background, className);

  if (!ring) {
    return <span className={classes}>{children}</span>;
  }

  return (
    <button
      type="button"
      aria-label={`Story ring ${ring.mode}. ${action}`}
      title={action}
      onClick={ring.cycle}
      className={classes}
    >
      {children}
    </button>
  );
}

function StoryAvatar({
  size,
  raised = false
}: {
  size: number;
  raised?: boolean;
}) {
  return (
    <StoryRing className="-m-1.25 p-0.5">
      <span
        className={cn(
          'block rounded-full p-0.75',
          raised ? 'bg-mock-raised' : 'bg-mock-surface'
        )}
      >
        <Avatar size={size} />
      </span>
    </StoryRing>
  );
}

const HIGHLIGHTS = [
  { label: 'matcha', variant: 7 },
  { label: 'run club', variant: 0 },
  { label: 'bay', variant: 1 },
  { label: 'offsite', variant: 2 },
  { label: 'sf', variant: 3 },
  { label: 'tahoe', variant: 6 }
];

function Profile() {
  return (
    <div className="mx-auto max-w-[935px] pt-4 @xl:pt-7.5">
      <div className="mx-auto max-w-[720px] px-4 text-sm/4.5 @xl:px-5">
        <div className="flex items-center gap-7 @max-[370px]:gap-4">
          <StoryRing className="-m-1.25 p-0.5 @xl:-mx-1.75 @xl:my-0 @xl:p-0.75">
            <span className="bg-mock-surface block rounded-full p-0.75 @xl:p-1">
              <span className="@xl:hidden">
                <Avatar size={avatars.profile.mobileSize} />
              </span>
              <span className="@max-xl:hidden">
                <Avatar size={avatars.profile.size} />
              </span>
            </span>
          </StoryRing>
          <div className="min-w-0 flex-1">
            <p className="flex h-8 items-center gap-2 font-semibold @xl:text-2xl/7.5 @xl:font-bold">
              <span className="truncate">
                <Username />
              </span>
              <EllipsisIcon size={16} className="shrink-0" />
            </p>
            <p className="mt-1 @max-xl:hidden">
              <DisplayName />
            </p>
            <Stats className="mt-2 flex max-w-61 justify-between gap-2 @max-[340px]:text-xs/4 @max-xs:hidden @xl:hidden [&_b]:block" />
            <Stats className="mt-3 flex gap-4 @max-xl:hidden" />
            <Bio className="mt-5 @max-xl:hidden" />
          </div>
        </div>
        <Stats className="mt-3 grid grid-cols-3 @xs:hidden [&_b]:block" />
        <p className="mt-6 font-semibold @xl:hidden">
          <DisplayName />
        </p>
        <Bio className="mt-1 @xl:hidden" />
        <div className="mt-4 flex h-8 gap-1 text-center font-semibold @xl:mt-6 @xl:h-11 @xl:gap-2 [&>span]:grid [&>span]:place-items-center [&>span]:rounded-lg @xl:[&>span]:rounded-[12px]">
          <span className="bg-mock-accent flex-1 text-white">Follow</span>
          <span className="bg-mock-fill flex-1">Message</span>
          <span className="bg-mock-fill w-8 @xl:w-11">
            <UserPlusIcon size={16} />
          </span>
        </div>

        <div className="mt-5 flex [scrollbar-width:none] gap-1 overflow-x-auto py-2 @xl:mt-10 @xl:gap-3 @xl:px-3">
          {HIGHLIGHTS.map(({ label, variant }) => (
            <div key={label} className="w-16 shrink-0 text-center @xl:w-21.25">
              <span className="border-mock-line mx-auto block w-fit rounded-full border-2 p-0.5 @xl:border-[3px] @xl:p-1">
                <Picture
                  variant={variant}
                  className="size-14 rounded-full @xl:size-18"
                />
              </span>
              <span className="mt-1 block text-xs/4 @xl:mt-2 @xl:font-semibold">
                <PreviewText label="Highlight">{label}</PreviewText>
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="text-mock-dim mx-auto mt-1 flex h-12 max-w-[788px] items-center justify-around @xl:mt-5 [&>svg]:mx-5">
        <span className="border-mock-ink text-mock-ink grid h-full place-items-center border-b-2 px-5">
          <Grid3x3Icon size={24} />
        </span>
        <Repeat2Icon size={24} />
        <SquareUserIcon size={24} />
      </div>
      <div className="grid grid-cols-3 gap-px">
        {[0, 2, 1].map((variant) => (
          <div key={variant} className="relative">
            <Picture variant={variant} className="aspect-[3/4]" />
            {variant === 2 && (
              <ImagesIcon
                size={20}
                className="absolute top-2 right-2 text-white"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

interface BlockProps {
  className: string;
}

function Stats({ className }: BlockProps) {
  return (
    <p className={className}>
      <span>
        <b className="font-semibold">
          <PreviewText label="Posts">48</PreviewText>
        </b>{' '}
        posts
      </span>
      <span>
        <b className="font-semibold">
          <PreviewText label="Followers">612</PreviewText>
        </b>{' '}
        followers
      </span>
      <span>
        <b className="font-semibold">
          <PreviewText label="Following">305</PreviewText>
        </b>{' '}
        following
      </span>
    </p>
  );
}

function Bio({ className }: BlockProps) {
  return (
    <div className={className}>
      <p>
        <PreviewText label="Bio" mentionClassName="text-mock-link">
          sf • founder @slopnet
        </PreviewText>
      </p>
      <p className="mt-1">
        <PreviewText label="Bio line 2">
          training for a sub-3 marathon
        </PreviewText>
      </p>
    </div>
  );
}

interface PostProps {
  picture: string;
}

function Post({ picture }: PostProps) {
  return (
    <article className="text-sm/4.5">
      <header className="flex items-center gap-3 py-3.25 pr-2.25 pl-3.25">
        <StoryAvatar size={avatars.post.size} />
        <p className="min-w-0 truncate">
          <Name>
            <Username />
          </Name>{' '}
          <span className="text-mock-dim">• 2h</span>
        </p>
        <EllipsisIcon size={24} className="ml-auto" />
      </header>
      <Picture className={picture} />
      <div className="px-2.75 pt-3.25 pb-4">
        <div className="flex items-center gap-3 font-semibold">
          <Count Icon={HeartIcon}>
            <PreviewText label="Likes">128</PreviewText>
          </Count>
          <Count Icon={MessageCircleIcon}>
            <PreviewText label="Comments">14</PreviewText>
          </Count>
          <Count Icon={Repeat2Icon}>
            <PreviewText label="Reposts">7</PreviewText>
          </Count>
          <BookmarkIcon size={24} className="ml-auto" />
        </div>
        <p className="mt-3 flex items-center gap-1">
          <Stranger size={18} tone={1} />
          <span>
            Liked by{' '}
            <Name>
              <PreviewText label="Name">maren.clay</PreviewText>
            </Name>{' '}
            and <Name>others</Name>
          </span>
        </p>
        <p className="mt-2">
          <Name>
            <Username />
          </Name>{' '}
          <PreviewText label="Caption">zone 2 with the cap table</PreviewText>
        </p>
      </div>
    </article>
  );
}

interface CountProps {
  Icon: LucideIcon;
  children: ReactNode;
}

function Count({ Icon, children }: CountProps) {
  return (
    <span className="flex items-center gap-1.5">
      <Icon size={24} />
      {children}
    </span>
  );
}

function Feed() {
  return (
    <div className="mx-auto max-w-[468px] @xl:py-6">
      <Post picture="aspect-[1.91] rounded-[6px]" />
    </div>
  );
}

function Comments() {
  return (
    <div className="mx-auto flex max-w-[360px] flex-col gap-6 px-4 py-6 @xl:py-10">
      <Comment name="maren.clay" tone={1} time="4h" likes="8 likes">
        did you pitch the whole way up
      </Comment>
      <Comment time="3h" likes="12 likes">
        <PreviewText label="Comment">only on the flats</PreviewText>
      </Comment>
      <Comment name="tobi.outside" tone={2} time="3h" likes="1 like">
        where does founder run club meet?
      </Comment>
      <Comment time="2h" likes="3 likes" isReply>
        <PreviewText label="Reply" mentionClassName="text-mock-link">
          @tobi.outside fort mason, 6am
        </PreviewText>
      </Comment>
      <Comment name="joana_ferreira" tone={4} time="1h" likes="2 likes">
        post the splits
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
  const { size } = avatars.comment;

  return (
    <div className={cn('flex items-start gap-3', isReply && 'pl-11')}>
      {name ? (
        <Stranger size={size} tone={tone} />
      ) : (
        <StoryAvatar size={size} />
      )}
      <div className="min-w-0 flex-1 text-sm/4.5">
        <p className="flex items-center gap-1">
          <Name>
            {name ? (
              <PreviewText label="Name">{name}</PreviewText>
            ) : (
              <Username />
            )}
          </Name>
          <span className="text-mock-dim">{time}</span>
        </p>
        <p>
          <PreviewText label="Comment">{children}</PreviewText>
        </p>
        <p className="text-mock-dim mt-2 flex gap-3 text-xs/4 font-semibold">
          <span>
            <PreviewText label="Comment likes" field={`${name}-${time}`}>
              {likes}
            </PreviewText>
          </span>
          <span>Reply</span>
        </p>
      </div>
      <HeartIcon size={16} className="text-mock-dim shrink-0 self-center" />
    </div>
  );
}

const threads = [
  { name: 'Maren Clay', text: 'Sent a photo', time: '2h', tone: 1 },
  { name: 'Tobi', text: 'You: fort mason!', time: '5h', tone: 2 },
  { name: 'Joana Ferreira', text: 'Liked a message', time: '1d', tone: 4 }
];

interface MessagePanelProps {
  caption: string;
  className: string;
  children: ReactNode;
}

function MessagePanel({ caption, className, children }: MessagePanelProps) {
  return (
    <figure className="flex min-w-0 flex-col">
      <figcaption className="text-mock-dim mb-2 text-xs font-medium @2xl:hidden">
        {caption}
      </figcaption>
      <div
        className={cn(
          'border-mock-line bg-mock-surface flex-1 @max-2xl:overflow-hidden @max-2xl:rounded-xl @max-2xl:border @max-2xl:shadow-sm',
          className
        )}
      >
        {children}
      </div>
    </figure>
  );
}

function Messages() {
  const { inbox, chatHeader, message } = avatars;

  return (
    <div className="grid grid-cols-1 @max-2xl:gap-6 @max-2xl:px-4 @max-2xl:py-6 @2xl:grid-cols-[min(47%,399px)_1fr]">
      <MessagePanel caption="Inbox" className="pb-2 @2xl:border-r">
        <p className="px-6 pt-4 pb-2 text-base/5 font-bold @max-2xl:hidden">
          Messages
        </p>
        <div className="bg-mock-raised flex items-center gap-3 rounded-[12px] px-6 py-2">
          <StoryAvatar size={inbox.size} raised />
          <div className="min-w-0 flex-1 text-sm/4.5">
            <Name className="mb-1 block">
              <DisplayName />
            </Name>
            <Name className="text-xs/4">
              <PreviewText label="Message">already here</PreviewText>
            </Name>
            <Meta> · 1m</Meta>
          </div>
          <span className="bg-mock-accent size-2 rounded-full" />
        </div>
        {threads.map(({ name, text, time, tone }) => (
          <div key={name} className="flex items-center gap-3 px-6 py-2">
            <Stranger size={inbox.size} tone={tone} />
            <div className="min-w-0 text-sm/4.5">
              <span className="mb-1 block">
                <PreviewText label="Name">{name}</PreviewText>
              </span>
              <Meta>
                <PreviewText label="Message">{text}</PreviewText> · {time}
              </Meta>
            </div>
          </div>
        ))}
      </MessagePanel>
      <MessagePanel caption="Chat" className="flex flex-col">
        <div className="border-mock-line flex items-center gap-3 border-b px-4 py-3.5">
          <StoryAvatar size={chatHeader.size} />
          <div className="min-w-0 flex-1">
            <Name className="block text-base/5">
              <DisplayName />
            </Name>
            <Meta>
              <PreviewText label="Status">Active now</PreviewText>
            </Meta>
          </div>
          <PhoneIcon size={24} className="shrink-0" />
          <VideoIcon size={24} className="shrink-0" />
          <InfoIcon size={24} className="shrink-0 @max-sm:hidden" />
        </div>
        <div className="flex flex-1 flex-col justify-end gap-2 p-4 pt-10 text-[15px]/5">
          <Meta className="mb-2 text-center">9:38 AM</Meta>
          <p className="bg-mock-accent ml-auto max-w-[70%] rounded-[18px] px-3 py-1.75 text-white">
            <PreviewText label="Message">equinox at 6?</PreviewText>
          </p>
          <div className="flex items-end gap-2">
            <Avatar size={message.size} />
            <p className="bg-mock-bubble max-w-[70%] rounded-[18px] px-3 py-1.75">
              <PreviewText label="Message">already here</PreviewText>
            </p>
          </div>
          <p className="border-mock-line text-mock-dim mt-4 flex items-center gap-3 rounded-full border px-4 py-2.75">
            <SmileIcon size={24} className="text-mock-ink" />
            Message...
          </p>
        </div>
      </MessagePanel>
    </div>
  );
}

export function InstagramGlance() {
  return <Post picture="aspect-[1.91]" />;
}

export const instagramViews: Array<PreviewView> = [
  { id: 'profile', label: 'Profile', Component: Profile },
  { id: 'feed', label: 'Feed', Component: Feed },
  { id: 'comments', label: 'Comments', Component: Comments },
  { id: 'messages', label: 'Messages', Component: Messages }
];
