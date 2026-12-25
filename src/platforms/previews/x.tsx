import { cn } from 'cn';
import {
  BookmarkIcon,
  CalendarDaysIcon,
  ChartNoAxesColumnIcon,
  ChevronDownIcon,
  EllipsisIcon,
  HeartIcon,
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
  Repeat2Icon,
  UploadIcon
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { PropsWithChildren, ReactNode } from 'react';

import { Avatar } from '@/components/avatar';
import { DisplayName, FirstName, PreviewText, Username } from '../identity';
import { Name, Picture, Stranger } from '../mock';
import { x } from '../specs';
import type { PreviewView } from '../types';

const { avatars } = x;

const POST_TEXT =
  'just hit $12k ARR. one $10 payment and a very strong feeling about next week';

const embedBorder =
  'mock-dark:border-[#2f3336] rounded-2xl border border-[#cfd9de]';

function Column({ children }: PropsWithChildren) {
  return (
    <div className="border-mock-line mx-auto max-w-[600px] text-[15px]/5 @[601px]:border-x">
      {children}
    </div>
  );
}

function Profile() {
  const { profile } = avatars;

  return (
    <Column>
      <Picture className="aspect-[5/2]" variant={5} />
      <div className="flex items-start justify-between px-4">
        <div
          className="bg-mock-surface rounded-full p-1"
          style={{ marginTop: -(profile.size / 2 + 6) }}
        >
          <Avatar size={profile.size} />
        </div>
        <div className="flex gap-2 pt-3">
          <RoundButton Icon={EllipsisIcon} className="@max-[350px]:hidden" />
          <RoundButton Icon={MailIcon} className="@max-[306px]:hidden" />
          <span className="bg-mock-strong text-mock-surface flex h-9 items-center rounded-full px-4.25 font-bold">
            Follow
          </span>
        </div>
      </div>
      <div className="px-4 pt-4">
        <Name className="mb-0.5 block text-xl/6 font-extrabold">
          <DisplayName />
        </Name>
        <span className="text-mock-dim">
          @<Username />
        </span>
        <p className="mt-3">
          <PreviewText label="Bio" mentionClassName="text-mock-link">
            building @slopnet. prev in stealth for 11 days
          </PreviewText>
        </p>
        <p className="text-mock-dim mt-3 flex flex-wrap gap-x-3 gap-y-1">
          <span className="flex items-center gap-1">
            <MapPinIcon size={19} />{' '}
            <PreviewText label="Location">san francisco</PreviewText>
          </span>
          <span className="flex items-center gap-1">
            <CalendarDaysIcon size={19} /> Joined{' '}
            <PreviewText label="Joined">March 2016</PreviewText>
          </span>
        </p>
        <p className="text-mock-dim mt-3 flex gap-5 text-sm/4">
          <span>
            <b className="text-mock-ink">
              <PreviewText label="Following">305</PreviewText>
            </b>{' '}
            Following
          </span>
          <span>
            <b className="text-mock-ink">
              <PreviewText label="Followers">612</PreviewText>
            </b>{' '}
            Followers
          </span>
        </p>
      </div>
      <div className="border-mock-line text-mock-dim mt-4 flex h-13.5 items-center justify-around border-b font-medium">
        <span className="text-mock-ink relative flex h-full items-center gap-1">
          Posts <ChevronDownIcon size={18} />
          <span className="bg-mock-accent absolute inset-x-0 bottom-0 h-1 rounded-full" />
        </span>
        <span>Replies</span>
        <span>Reposts</span>
        <span>Media</span>
      </div>
      <VisitorPost />
    </Column>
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
        'mock-dark:border-[#536471] grid size-9 place-items-center rounded-full border border-[#cfd9de]',
        className
      )}
    >
      <Icon size={20} />
    </span>
  );
}

interface PostProps {
  avatar: ReactNode;
  name?: ReactNode;
  handle?: ReactNode;
  time: string;
  counts: [replies: string, reposts: string, likes: string, views: string];
  isThreaded?: boolean;
  children: ReactNode;
}

function Post({
  avatar,
  name = <DisplayName />,
  handle = (
    <>
      @<Username />
    </>
  ),
  time,
  counts,
  isThreaded,
  children
}: PostProps) {
  const [replies, reposts, likes, views] = counts;
  const postId = typeof handle === 'string' ? handle : time;

  return (
    <article className="flex gap-2 px-4 pt-3 text-[15px]/5">
      <div className="flex flex-col items-center gap-1">
        {avatar}
        {isThreaded && (
          <span className="mock-dark:bg-[#333639] w-0.5 flex-1 bg-[#cfd9de]" />
        )}
      </div>
      <div className="min-w-0 flex-1 pb-3">
        <div className="mb-1 flex gap-1">
          <p className="truncate">
            <Name className="font-bold">
              <PreviewText label="Name">{name}</PreviewText>
            </Name>{' '}
            <span className="text-mock-dim">
              <PreviewText label="Handle">{handle}</PreviewText> · {time}
            </span>
          </p>
          <EllipsisIcon size={19} className="text-mock-dim ml-auto shrink-0" />
        </div>
        {children}
        <div className="text-mock-dim mt-3 flex items-center justify-between text-[13px]/4">
          <Action Icon={MessageCircleIcon}>
            <PreviewText label="Replies" field={postId}>
              {replies}
            </PreviewText>
          </Action>
          <Action Icon={Repeat2Icon}>
            <PreviewText label="Reposts" field={postId}>
              {reposts}
            </PreviewText>
          </Action>
          <Action Icon={HeartIcon}>
            <PreviewText label="Likes" field={postId}>
              {likes}
            </PreviewText>
          </Action>
          <span className="@max-xs:hidden">
            <Action Icon={ChartNoAxesColumnIcon}>
              <PreviewText label="Views" field={postId}>
                {views}
              </PreviewText>
            </Action>
          </span>
          <span className="flex gap-3">
            <BookmarkIcon size={19} className="@max-sm:hidden" />
            <UploadIcon size={19} />
          </span>
        </div>
      </div>
    </article>
  );
}

interface ActionProps {
  Icon: LucideIcon;
  children: ReactNode;
}

function Action({ Icon, children }: ActionProps) {
  return (
    <span className="flex items-center gap-1">
      <Icon size={19} />
      <span className="[text-box:trim-both_cap_alphabetic]">{children}</span>
    </span>
  );
}

function VisitorPost() {
  return (
    <Post
      avatar={<Avatar size={avatars.post.size} />}
      time="2h"
      counts={['14', '9', '128', '4.1K']}
    >
      <p>
        <PreviewText label="Post">{POST_TEXT}</PreviewText>
      </p>
    </Post>
  );
}

function QuotePost() {
  return (
    <Post
      avatar={<Stranger size={avatars.post.size} tone={2} />}
      name="Ines Duarte"
      handle="@inesduarte"
      time="1h"
      counts={['3', '1', '42', '1.8K']}
    >
      <p>
        <FirstName />{' '}
        <PreviewText label="Reply">
          that was me paying you back for matcha
        </PreviewText>
      </p>
      <div className={cn(embedBorder, 'mt-3 p-3')}>
        <p className="flex items-center gap-1">
          <Avatar size={avatars.quote.size} />
          <Name className="truncate font-bold">
            <DisplayName />
          </Name>
          <span className="text-mock-dim truncate">
            @<Username /> · 2h
          </span>
        </p>
        <p className="mt-1">
          <PreviewText label="Post">{POST_TEXT}</PreviewText>
        </p>
      </div>
    </Post>
  );
}

function Timeline() {
  return (
    <Column>
      <div className="divide-mock-line divide-y">
        <VisitorPost />
        <QuotePost />
        <Post
          avatar={<Stranger size={avatars.post.size} tone={4} />}
          name="Fogline Capital"
          handle="@foglinecap"
          time="3h"
          counts={['8', '21', '230', '12K']}
        >
          <p>
            <PreviewText label="Post">
              taking pitches on the sausalito ferry today. you have until we
              dock.
            </PreviewText>
          </p>
          <Picture
            variant={1}
            className={cn(embedBorder, 'mt-3 aspect-video')}
          />
        </Post>
      </div>
    </Column>
  );
}

function Replies() {
  const { reply } = avatars;

  return (
    <Column>
      <Post
        avatar={<Stranger size={reply.size} tone={3} />}
        name="Marcus Bell"
        handle="@marcusbell"
        time="5h"
        counts={['36', '88', '940', '51K']}
        isThreaded
      >
        <p>
          <PreviewText label="Post">
            if you’re an early stage founder you should be talking to your users
            every single day
          </PreviewText>
        </p>
      </Post>
      <Post
        avatar={<Avatar size={reply.size} />}
        time="4h"
        counts={['2', '1', '37', '1.2K']}
      >
        <p>
          <PreviewText label="Reply">i call my mom every morning</PreviewText>
        </p>
      </Post>
      <div className="border-mock-line border-t">
        <Post
          avatar={<Stranger size={reply.size} tone={1} />}
          name="Priya Raman"
          handle="@priyamaps"
          time="4h"
          counts={['1', '0', '12', '640']}
        >
          <p>
            <PreviewText label="Reply">how’s retention</PreviewText>
          </p>
        </Post>
      </div>
    </Column>
  );
}

const threads = [
  { name: 'Ines Duarte', text: 'Ha, exactly', time: '1h', tone: 2 },
  { name: 'Marcus Bell', text: 'You: will do', time: '6h', tone: 3 },
  { name: 'Priya Raman', text: 'Thanks again!', time: '2d', tone: 1 }
];

function Messages() {
  const { inbox, chatIntro } = avatars;

  return (
    <div className="grid grid-cols-1 text-[15px]/5 @2xl:grid-cols-[19rem_1fr]">
      <div className="border-mock-line @2xl:border-r">
        <p className="px-4 py-4 text-xl/6 font-bold">Chat</p>
        <div className="bg-mock-fill flex gap-2 px-4 py-3">
          <Avatar size={inbox.size} />
          <Thread
            name={<DisplayName />}
            text={
              <PreviewText label="Message">just sent the docsend</PreviewText>
            }
            time="3m"
          />
        </div>
        {threads.map(({ tone, ...thread }) => (
          <div key={thread.name} className="flex gap-2 px-4 py-3">
            <Stranger size={inbox.size} tone={tone} />
            <Thread {...thread} />
          </div>
        ))}
      </div>
      <div className="border-mock-line flex flex-col px-4 py-5 @max-2xl:border-t">
        <div className="flex flex-col items-center pb-8 text-center">
          <Avatar size={chatIntro.size} />
          <Name className="mt-2 font-bold">
            <DisplayName />
          </Name>
          <span className="text-mock-dim">
            @<Username />
          </span>
          <span className="text-mock-dim mt-2 text-[13px]/4">
            Joined <PreviewText label="Joined">March 2016</PreviewText> ·{' '}
            <PreviewText label="Followers">612</PreviewText> Followers
          </span>
        </div>
        <div className="mt-auto flex flex-col gap-1.5">
          <p className="bg-mock-accent ml-auto rounded-3xl rounded-br-sm px-4 py-3 text-white">
            <PreviewText label="Message">can you send the deck?</PreviewText>
          </p>
          <p className="bg-mock-bubble w-fit rounded-3xl rounded-bl-sm px-4 py-3">
            <PreviewText label="Message">just sent the docsend</PreviewText>
          </p>
          <span className="text-mock-dim text-[13px]/4">9:41 AM</span>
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
      <p className="flex justify-between gap-2">
        <Name className="truncate font-bold">
          <PreviewText label="Name">{name}</PreviewText>
        </Name>
        <span className="text-mock-dim shrink-0">{time}</span>
      </p>
      <p className="text-mock-dim truncate">
        <PreviewText label="Message">{text}</PreviewText>
      </p>
    </div>
  );
}

export function XGlance() {
  return (
    <div className="divide-mock-line divide-y">
      <VisitorPost />
      <QuotePost />
    </div>
  );
}

export const xViews: Array<PreviewView> = [
  { id: 'profile', label: 'Profile', Component: Profile },
  { id: 'timeline', label: 'Timeline', Component: Timeline },
  { id: 'replies', label: 'Replies', Component: Replies },
  { id: 'messages', label: 'Messages', Component: Messages }
];
