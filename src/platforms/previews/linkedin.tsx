import {
  EarthIcon,
  EllipsisIcon,
  MessageSquareTextIcon,
  Repeat2Icon,
  SendIcon,
  ThumbsUpIcon
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

import { Avatar } from '@/components/avatar';
import { cn } from '@/lib/utils';
import { DisplayName, FirstName } from '../identity';
import { Meta, Name, Picture, Stranger } from '../mock';
import { linkedin } from '../specs';
import type { PreviewView } from '../types';

const { avatars } = linkedin;

const HEADLINE = 'Co-Founder & CEO at Slopnet';

const card =
  'bg-mock-surface border-mock-line overflow-hidden rounded-[8px] border';

const pill = 'rounded-full border px-2.75 py-1.5 text-sm/4.5 font-semibold';

function Profile() {
  return (
    <div className="p-3 @xl:p-6">
      <div className={cn(card, 'mx-auto max-w-[792px] pb-6')}>
        <Picture className="aspect-[4/1] min-h-28" variant={3} />
        <div className="px-4 @xl:px-6">
          <div className="bg-mock-surface relative -mt-24 w-fit rounded-full p-1">
            <Avatar size={avatars.profile.size} />
          </div>
          <div className="mt-4 flex items-start justify-between gap-6 @xl:mt-8">
            <div>
              <p className="text-2xl/[30px] font-semibold">
                <DisplayName />
              </p>
              <p className="mt-1 text-base/5">{HEADLINE}</p>
              <p className="text-mock-dim mt-1 text-sm/[17.5px]">
                San Francisco, CA ·{' '}
                <span className="text-mock-link font-semibold">
                  Contact info
                </span>
              </p>
              <p className="text-mock-link mt-2 text-sm/[17.5px] font-semibold">
                500+ connections
              </p>
            </div>
            <p className="mt-1 flex w-1/3 shrink-0 items-center gap-2 text-sm/[17.5px] font-semibold @max-xl:hidden">
              <Picture variant={4} className="size-8 w-8!" />
              Slopnet
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <span
              className={cn(
                pill,
                'bg-mock-accent mock-dark:bg-mock-link mock-dark:text-black/90 border-transparent text-white'
              )}
            >
              Connect
            </span>
            <span className={cn(pill, 'border-mock-link text-mock-link')}>
              Message
            </span>
            <span
              className={cn(
                pill,
                'border-mock-dim text-mock-dim @max-xs:hidden'
              )}
            >
              More
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

interface PostProps {
  picture: string;
}

function Post({ picture }: PostProps) {
  return (
    <article className="text-sm/5">
      <header className="flex gap-2 px-3 pt-3">
        <Avatar size={avatars.post.size} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-base/5">
            <Name>
              <DisplayName />
            </Name>{' '}
            <Meta>· 1st</Meta>
          </p>
          <Meta className="block truncate leading-3.75">{HEADLINE}</Meta>
          <Meta className="flex items-center gap-1 leading-4">
            2h · <EarthIcon size={16} aria-hidden />
          </Meta>
        </div>
        <EllipsisIcon
          size={20}
          aria-hidden
          className="text-mock-dim shrink-0"
        />
      </header>
      <p className="px-3 pt-2 pb-3">
        We’re hiring a founding engineer at Slopnet. Our AI books meetings while
        you sleep. I love to sleep.
      </p>
      <Picture className={picture} variant={4} />
      <div className="text-mock-dim flex h-12 items-center gap-3 px-4 text-sm/[17.5px] font-semibold">
        <Stranger size={24} tone={2} />
        <Count Icon={ThumbsUpIcon}>86</Count>
        <Count Icon={MessageSquareTextIcon}>12</Count>
        <Count Icon={Repeat2Icon}>4</Count>
        <SendIcon size={20} aria-hidden />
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
      <Icon size={20} aria-hidden />
      {children}
    </span>
  );
}

function Feed() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-3 p-3 @xl:gap-6 @xl:p-6">
      <aside className={cn(card, 'w-54 pb-4 @max-2xl:w-full')}>
        <Picture className="h-14" variant={3} />
        <div className="px-4">
          <div className="bg-mock-surface relative -mt-6 w-fit rounded-full p-0.5">
            <Avatar size={avatars.sidebar.size} />
          </div>
          <Name className="mt-2 block text-xl/[25px]">
            <DisplayName />
          </Name>
          <p className="mt-0.5 text-xs/3.75">{HEADLINE}</p>
          <Meta className="mt-0.5 block leading-3.75">San Francisco, CA</Meta>
          <p className="mt-2 flex items-center gap-2 text-xs/3.75 font-semibold">
            <Picture variant={4} className="size-6 w-6!" />
            Slopnet
          </p>
        </div>
      </aside>
      <div
        className={cn(card, 'w-full max-w-[552px] flex-1 @max-2xl:flex-none')}
      >
        <Post picture="aspect-[5/3]" />
      </div>
    </div>
  );
}

function Comments() {
  return (
    <div className="p-3 @xl:p-6">
      <div
        className={cn(
          card,
          'mx-auto flex max-w-[552px] flex-col gap-4 px-3 py-4'
        )}
      >
        <Comment
          name="Amara Osei"
          headline="Partner at Fogline Capital"
          tone={3}
          time="3h"
        >
          Can vouch for <FirstName />, who replied to my email at 4am.
        </Comment>
        <Comment time="2h">That was the AI, Amara. (it was me)</Comment>
        <Comment
          name="Lukas Brandt"
          headline="CS student at Stanford"
          tone={4}
          time="1h"
        >
          Do I need a degree?
        </Comment>
        <Comment time="1h" isReply>
          I’m still on a leave of absence.
        </Comment>
      </div>
    </div>
  );
}

interface CommentProps {
  name?: string;
  headline?: string;
  tone?: number;
  time: string;
  isReply?: boolean;
  children: ReactNode;
}

function Comment({
  name,
  headline = HEADLINE,
  tone,
  time,
  isReply,
  children
}: CommentProps) {
  const { size } = avatars.comment;

  return (
    <div className={cn('flex gap-2', isReply && 'pl-10')}>
      {name ? <Stranger size={size} tone={tone} /> : <Avatar size={size} />}
      <div className="min-w-0 flex-1 text-sm/5">
        <div className="flex h-5 items-start gap-1">
          <Name className="truncate leading-[17.5px]">
            {name ?? <DisplayName />}
          </Name>
          {name ? (
            <Meta>· 2nd</Meta>
          ) : (
            <span className="bg-mock-dim text-mock-surface rounded-xs px-1 text-xs/4 font-semibold">
              Author
            </span>
          )}
          <Meta className="ml-auto shrink-0">{time}</Meta>
          <EllipsisIcon
            size={16}
            className="text-mock-dim shrink-0"
            aria-hidden
          />
        </div>
        <Meta className="block truncate leading-3.75">{headline}</Meta>
        <p className="mt-2">{children}</p>
        <div className="text-mock-dim mt-3.5 flex items-center gap-4 text-sm/[17.5px]">
          <Count Icon={ThumbsUpIcon}>8</Count>
          <Count Icon={MessageSquareTextIcon}>1</Count>
          <SendIcon size={20} aria-hidden />
        </div>
      </div>
    </div>
  );
}

const threads = [
  { name: 'Amara Osei', text: 'You: Thanks again!', time: '9:02 AM', tone: 3 },
  {
    name: 'Lukas Brandt',
    text: 'Sent my GitHub',
    time: 'Dec 18',
    tone: 4
  },
  { name: 'Helena Voss', text: 'Talk soon', time: 'Dec 12', tone: 1 }
];

function Messages() {
  const { inbox, message } = avatars;

  return (
    <div className="p-3 @xl:p-6">
      <div
        className={cn(
          card,
          'grid grid-cols-1 text-sm/5 @2xl:grid-cols-[18rem_1fr]'
        )}
      >
        <div className="border-mock-line @2xl:border-r">
          <p className="border-mock-line border-b px-4 py-3 font-semibold">
            Messaging
          </p>
          <div className="bg-mock-raised border-mock-link flex items-center gap-2 border-l-4 py-3 pr-4 pl-3">
            <Avatar size={inbox.size} />
            <Thread
              name={<DisplayName />}
              text="Let’s do a walking 1:1"
              time="9:41 AM"
            />
          </div>
          {threads.map(({ tone, ...thread }) => (
            <div key={thread.name} className="flex gap-2 pr-4 pl-4">
              <span className="py-3">
                <Stranger size={inbox.size} tone={tone} />
              </span>
              <div className="border-mock-line flex min-w-0 flex-1 items-center border-t">
                <Thread {...thread} />
              </div>
            </div>
          ))}
        </div>
        <div className="border-mock-line flex flex-col @max-2xl:border-t">
          <div className="border-mock-line border-b px-4 py-2.5">
            <Name className="block">
              <DisplayName />
            </Name>
            <Meta>{HEADLINE}</Meta>
          </div>
          <div className="mt-auto flex flex-col gap-4 px-4 pt-8 pb-5">
            <Message
              avatar={<Stranger size={message.size} tone={0} />}
              name="Daniel Roth"
              time="9:30 AM"
            >
              I saw the founding engineer post. How much runway do you have?
            </Message>
            <Message
              avatar={<Avatar size={message.size} />}
              name={<DisplayName />}
              time="9:41 AM"
            >
              Let’s do a walking 1:1
            </Message>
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
      <p className="flex items-baseline justify-between gap-2">
        <span className="truncate text-base/5">{name}</span>
        <Meta className="shrink-0">{time}</Meta>
      </p>
      <p className="text-mock-dim truncate">{text}</p>
    </div>
  );
}

interface MessageProps {
  avatar: ReactNode;
  name: ReactNode;
  time: string;
  children: ReactNode;
}

function Message({ avatar, name, time, children }: MessageProps) {
  return (
    <div className="flex gap-2">
      {avatar}
      <div className="min-w-0">
        <Name>{name}</Name> <Meta>· {time}</Meta>
        <p>{children}</p>
      </div>
    </div>
  );
}

export function LinkedinGlance() {
  return <Post picture="aspect-[1.91]" />;
}

export const linkedinViews: Array<PreviewView> = [
  { id: 'profile', label: 'Profile', Component: Profile },
  { id: 'feed', label: 'Feed', Component: Feed },
  { id: 'comments', label: 'Comments', Component: Comments },
  { id: 'messages', label: 'Messages', Component: Messages }
];
