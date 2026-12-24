import {
  CirclePlusIcon,
  GiftIcon,
  HashIcon,
  HeadphonesIcon,
  MicIcon,
  SettingsIcon,
  SmileIcon,
  UsersIcon,
  Volume2Icon
} from 'lucide-react';
import type { ReactNode } from 'react';

import { Avatar } from '@/components/avatar';
import { Meta, Name, Stranger } from '../mock';
import { discord } from '../specs';
import type { PreviewView } from '../types';

const { avatars } = discord;

interface AvatarSlotProps {
  size: number;
  children: ReactNode;
}

/** Cut through to the actual row color, even on translucent selections. */
function Presence({ size, children }: AvatarSlotProps) {
  const badge = size >= avatars.popout.size ? size * 0.2 : 10;
  const inset =
    size === avatars.fullProfile.size
      ? 8
      : size === avatars.popout.size
        ? 4
        : 0;
  const center = size - inset - badge / 2;
  const radius = badge / 2 + (size >= avatars.popout.size ? 6 : 3);

  return (
    <span className="relative block w-fit shrink-0">
      <span
        className="block"
        style={{
          maskImage: `radial-gradient(circle at ${center}px ${center}px, transparent ${radius}px, black ${radius + 0.5}px)`
        }}
      >
        {children}
      </span>
      <span
        className="bg-mock-online absolute rounded-full"
        style={{ width: badge, height: badge, right: inset, bottom: inset }}
      />
    </span>
  );
}

function Profile() {
  const { popout, fullProfile } = avatars;

  return (
    <div className="flex flex-wrap items-start justify-center gap-6 px-4 py-6 @2xl:py-10">
      <ProfileCard size={popout.size}>
        <p className="bg-mock-fill text-mock-dim mt-4 flex items-center rounded-lg px-3 py-2.5 text-sm">
          Message @colevenn
          <SmileIcon size={20} aria-hidden className="ml-auto" />
        </p>
      </ProfileCard>
      <ProfileCard size={fullProfile.size}>
        <div className="mt-4 flex gap-2 text-sm/4.5 font-medium">
          <span className="bg-mock-accent rounded-lg px-4 py-1.75 text-white">
            Message
          </span>
          <span className="rounded-lg bg-[rgb(151_151_159/0.12)] px-4 py-1.75">
            Add Friend
          </span>
        </div>
        <div className="border-mock-line mt-5 flex gap-6 border-b text-sm font-medium">
          <span className="border-mock-ink border-b-2 pb-2.5">About Me</span>
          <span className="text-mock-dim">Mutual Servers</span>
        </div>
        <Meta className="mt-4 block">Member Since</Meta>
        <p className="mt-1 text-sm">Mar 14, 2019</p>
      </ProfileCard>
    </div>
  );
}

function ProfileCard({ size, children }: AvatarSlotProps) {
  const full = size === avatars.fullProfile.size;

  return (
    <div
      className={`bg-mock-raised overflow-hidden shadow-[0_8px_24px_rgb(0_0_0/0.14)] ${full ? 'w-100 rounded-[16px]' : 'w-75 rounded-[8px]'}`}
    >
      <div className={`bg-[#5b7f8c] ${full ? 'h-35' : 'h-26.25'}`} />
      <div className={full ? 'px-8 pb-8' : 'px-4 pb-4'}>
        <div
          className={`bg-mock-raised ring-mock-raised relative w-fit rounded-full ring-6 ${full ? '-mt-15' : '-mt-11'}`}
        >
          <Presence size={size}>
            <Avatar size={size} />
          </Presence>
        </div>
        <Name
          className={full ? 'mt-6 block text-2xl/8' : 'mt-2.75 block text-xl/6'}
        >
          Cole Venn
        </Name>
        <span className="text-mock-strong block text-sm/4.5">colevenn</span>
        <p className="mt-3 text-sm/4.5">in sf. building an ai calendar.</p>
        {children}
      </div>
    </div>
  );
}

function ServerChat() {
  const { memberList } = avatars;

  return (
    <div className="bg-mock-surface text-base/5">
      <div className="border-mock-line flex h-12 items-center gap-2 border-b px-4 font-medium">
        <HashIcon size={22} aria-hidden className="text-mock-dim" />
        general
        <UsersIcon size={22} aria-hidden className="text-mock-dim ml-auto" />
      </div>
      <div className="grid @2xl:grid-cols-[1fr_15rem]">
        <div className="flex min-w-0 flex-col justify-end gap-4.25 pt-5">
          <ChatMessage name="mossy" tone={1} color="#c06a3d" time="9:38 PM">
            is the agent live?
          </ChatMessage>
          <ChatMessage time="9:41 PM">
            yeah i’m booking the calls manually
          </ChatMessage>
          <ChatMessage
            name="kestrel"
            tone={3}
            color="#3b8f6b"
            time="9:42 PM"
            isReply
          >
            go to bed Cole
          </ChatMessage>
          <ChatInput>Message #general</ChatInput>
        </div>
        <div className="border-mock-line px-2 pt-5 pb-4 @max-2xl:border-t @2xl:border-l">
          <MemberGroup>Online — 3</MemberGroup>
          <Member>
            <Presence size={memberList.size}>
              <Avatar size={memberList.size} />
            </Presence>
            <span className="truncate font-medium">Cole Venn</span>
          </Member>
          <Member>
            <Presence size={memberList.size}>
              <Stranger size={memberList.size} tone={3} />
            </Presence>
            <span className="truncate font-medium text-[#3b8f6b]">kestrel</span>
          </Member>
          <Member>
            <Presence size={memberList.size}>
              <Stranger size={memberList.size} tone={1} />
            </Presence>
            <span className="truncate font-medium text-[#c06a3d]">mossy</span>
          </Member>
          <MemberGroup>Offline — 1</MemberGroup>
          <Member className="opacity-40">
            <Stranger size={memberList.size} tone={2} />
            <span className="truncate font-medium">oldport</span>
          </Member>
        </div>
      </div>
    </div>
  );
}

interface RowProps {
  className?: string;
  children: ReactNode;
}

function MemberGroup({ children }: RowProps) {
  return (
    <p className="text-mock-dim px-2 pt-2 pb-1 text-sm/4.5 font-medium">
      {children}
    </p>
  );
}

function Member({ className = '', children }: RowProps) {
  return (
    <div className={`flex h-10.5 items-center gap-3 px-2 ${className}`}>
      {children}
    </div>
  );
}

interface ChatMessageProps {
  /** Left out for the visitor. */
  name?: string;
  tone?: number;
  color?: string;
  time: string;
  /** Shows the message answers the visitor. */
  isReply?: boolean;
  children: ReactNode;
}

function ChatMessage({
  name,
  tone,
  color,
  time,
  isReply,
  children
}: ChatMessageProps) {
  const { message, reply } = avatars;

  return (
    <div className="px-4">
      {isReply && (
        <div className="mb-1 flex items-center gap-1 text-sm/4.5">
          {/* starts at the center of the picture below */}
          <span className="border-mock-dim/50 mt-2.5 ml-4.75 h-3 w-8.25 shrink-0 rounded-tl-md border-t-2 border-l-2" />
          <Avatar size={reply.size} />
          <span className="text-mock-dim min-w-0 truncate">
            <span className="text-mock-ink font-medium">Cole Venn</span> yeah
            i’m booking the calls manually
          </span>
        </div>
      )}
      <div className="flex gap-4">
        {name ? (
          <Stranger size={message.size} tone={tone} />
        ) : (
          <Avatar size={message.size} />
        )}
        <div className="min-w-0 flex-1 text-base/5.5">
          <p>
            <span className="mr-2 font-medium" style={{ color }}>
              {name ?? 'Cole Venn'}
            </span>
            <Meta>{time}</Meta>
          </p>
          <p>{children}</p>
        </div>
      </div>
    </div>
  );
}

function ChatInput({ children }: RowProps) {
  return (
    <p className="border-mock-line text-mock-dim mock-dark:bg-[#222327] mx-2 mb-2 flex h-14 items-center gap-3 rounded-lg border bg-white px-4">
      <CirclePlusIcon size={22} aria-hidden className="shrink-0" />
      <span className="min-w-0 flex-1 truncate">{children}</span>
      <GiftIcon size={22} aria-hidden className="shrink-0" />
      <SmileIcon size={22} aria-hidden className="shrink-0" />
    </p>
  );
}

const friends = [
  { name: 'kestrel', tone: 3 },
  { name: 'mossy', tone: 1 },
  { name: 'oldport', tone: 2 }
];

function DirectMessages() {
  const { directMessage, popout } = avatars;

  return (
    <div className="grid text-base/5 @2xl:grid-cols-[17rem_1fr]">
      <div className="px-2 pt-3 pb-4">
        <p className="text-mock-dim px-2 py-2 text-sm/4.5 font-medium">
          Direct Messages
        </p>
        <div className="bg-mock-fill flex h-10.5 items-center gap-3 rounded-[8px] px-2">
          <Presence size={directMessage.size}>
            <Avatar size={directMessage.size} />
          </Presence>
          <span className="truncate font-medium">Cole Venn</span>
        </div>
        {friends.map(({ name, tone }) => (
          <div
            key={name}
            className="text-mock-dim mt-0.5 flex h-10.5 items-center gap-3 px-2 font-medium"
          >
            <Stranger size={directMessage.size} tone={tone} />
            {name}
          </div>
        ))}
      </div>
      <div className="bg-mock-surface border-mock-line flex min-w-0 flex-col justify-end gap-4.25 pt-8 @max-2xl:border-t @2xl:border-l">
        <div className="px-4">
          <Avatar size={popout.size} />
          <p className="mt-2 text-[28px]/9 font-bold">Cole Venn</p>
          <p className="text-xl/6 font-medium">colevenn</p>
          <p className="text-mock-dim mt-3">
            This is the beginning of your direct message history with{' '}
            <b className="font-semibold">Cole Venn</b>.
          </p>
        </div>
        <ChatMessage time="9:41 PM">can you take the 3am shift?</ChatMessage>
        <ChatInput>Message @Cole Venn</ChatInput>
      </div>
    </div>
  );
}

const callers = [
  { name: 'kestrel', tone: 3 },
  { name: 'mossy', tone: 1 },
  { name: 'oldport', tone: 2 }
];

function Voice() {
  const { voice, userPanel } = avatars;

  return (
    <div className="mx-auto max-w-[375px] px-2 py-6 text-base/5 @xl:py-10">
      <Channel icon={<HashIcon size={20} aria-hidden />}>general</Channel>
      <Channel icon={<HashIcon size={20} aria-hidden />}>screenshots</Channel>
      <Channel icon={<Volume2Icon size={20} aria-hidden />} isActive>
        war room
      </Channel>
      <div className="flex flex-col pb-6 pl-8 text-sm font-medium">
        <span className="flex h-8 items-center gap-2 px-2">
          {/* green ring shows who is speaking */}
          <span className="rounded-full shadow-[0_0_0_2px_var(--mock-page),0_0_0_4px_var(--mock-online)]">
            <Avatar size={voice.size} />
          </span>
          <span className="pl-0.5">Cole Venn</span>
        </span>
        {callers.map(({ name, tone }) => (
          <span
            key={name}
            className="text-mock-dim flex h-8 items-center gap-2 px-2"
          >
            <Stranger size={voice.size} tone={tone} />
            {name}
          </span>
        ))}
      </div>
      <div className="bg-mock-raised border-mock-line flex h-14.5 items-center gap-2 rounded-[8px] border px-2.75">
        <Presence size={userPanel.size}>
          <Avatar size={userPanel.size} />
        </Presence>
        <div className="min-w-0 flex-1 font-medium">
          <p className="text-mock-strong truncate text-base/4.5">Cole Venn</p>
          <Meta className="mt-0.5 block leading-[13px]">Online</Meta>
        </div>
        <span className="text-mock-dim flex gap-3 pr-1">
          <MicIcon size={20} aria-hidden />
          <HeadphonesIcon size={20} aria-hidden />
          <SettingsIcon size={20} aria-hidden />
        </span>
      </div>
    </div>
  );
}

interface ChannelProps {
  icon: ReactNode;
  isActive?: boolean;
  children: ReactNode;
}

function Channel({ icon, isActive, children }: ChannelProps) {
  return (
    <p
      className={`flex h-8 items-center gap-2 px-2 font-medium ${isActive ? '' : 'text-mock-dim'}`}
    >
      <span className="text-mock-dim">{icon}</span>
      {children}
    </p>
  );
}

export function DiscordGlance() {
  return (
    <div className="flex flex-col gap-4.25 py-5">
      <ChatMessage name="mossy" tone={1} color="#c06a3d" time="9:38 PM">
        is the agent live?
      </ChatMessage>
      <ChatMessage time="9:41 PM">
        yeah i’m booking the calls manually
      </ChatMessage>
      <ChatMessage
        name="kestrel"
        tone={3}
        color="#3b8f6b"
        time="9:42 PM"
        isReply
      >
        go to bed Cole
      </ChatMessage>
    </div>
  );
}

export const discordViews: Array<PreviewView> = [
  { id: 'profile', label: 'Profile', Component: Profile },
  { id: 'server-chat', label: 'Server chat', Component: ServerChat },
  {
    id: 'direct-messages',
    label: 'Direct messages',
    Component: DirectMessages
  },
  { id: 'voice', label: 'Voice', Component: Voice }
];
