import {
  CirclePlus,
  Gift,
  Hash,
  Headphones,
  Mic,
  Settings,
  Smile,
  Users,
  Volume2
} from 'lucide-react';
import type { ReactNode } from 'react';

import { Avatar } from '@/components/avatar';
import { Meta, Name, Stranger } from '../mock';
import { discord } from '../specs';
import type { PreviewView } from '../types';

const { avatars } = discord;

const online = 'bg-[#269153] mock-dark:bg-[#3d9e60]';

interface PresenceProps {
  size: number;
  /** Color around badge, which reads as a bite taken out of the picture. */
  ring?: string;
  children: ReactNode;
}

/** Online badge that covers the lower right of Discord avatars. */
function Presence({
  size,
  ring = 'var(--mock-surface)',
  children
}: PresenceProps) {
  const isLarge = size >= 80;
  const badge = isLarge ? size * 0.2 : 10;

  return (
    <span className="relative block w-fit shrink-0">
      {children}
      <span
        className={`absolute rounded-full ${online}`}
        style={{
          width: badge,
          height: badge,
          right: isLarge ? size * 0.04 : -1,
          bottom: isLarge ? size * 0.04 : -1,
          boxShadow: `0 0 0 ${isLarge ? 6 : 3}px ${ring}`
        }}
      />
    </span>
  );
}

function Profile() {
  const { popout, fullProfile } = avatars;

  return (
    <div className="flex flex-wrap items-start justify-center gap-6 px-4 py-6 @2xl:py-10">
      <ProfileCard size={popout.size} className="w-75" banner="h-26.25">
        <p className="bg-mock-fill text-mock-dim mt-4 flex items-center rounded-lg px-3 py-2.5 text-sm">
          Message @yourname
          <Smile size={20} aria-hidden className="ml-auto" />
        </p>
      </ProfileCard>
      <ProfileCard
        size={fullProfile.size}
        className="w-full max-w-105"
        banner="h-35"
      >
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

interface ProfileCardProps {
  size: number;
  className: string;
  banner: string;
  children: ReactNode;
}

function ProfileCard({ size, className, banner, children }: ProfileCardProps) {
  return (
    <div
      className={`bg-mock-raised border-mock-line overflow-hidden rounded-lg border shadow-[0_8px_24px_rgb(0_0_0/0.14)] ${className}`}
    >
      <div className={`${banner} bg-[#5b7f8c]`} />
      <div className="px-4 pb-4">
        <div
          className="border-mock-raised bg-mock-raised w-fit rounded-full border-6"
          style={{ marginTop: -(size / 2 + 6), marginLeft: -6 }}
        >
          <Presence size={size} ring="var(--mock-raised)">
            <Avatar size={size} />
          </Presence>
        </div>
        <Name className="mt-2 block text-xl/6 font-bold">Your Name</Name>
        <span className="text-sm/4.5">yourname</span>
        <p className="mt-3 text-sm/4.5">Mostly here for the co-op nights.</p>
        {children}
      </div>
    </div>
  );
}

function ServerChat() {
  const { memberList } = avatars;

  return (
    <div className="bg-mock-surface">
      <div className="border-mock-line flex h-12 items-center gap-2 border-b px-4 font-medium">
        <Hash size={22} aria-hidden className="text-mock-dim" />
        general
        <Users size={22} aria-hidden className="text-mock-dim ml-auto" />
      </div>
      <div className="grid @2xl:grid-cols-[1fr_15rem]">
        <div className="flex min-w-0 flex-col justify-end gap-4.25 pt-5">
          <ChatMessage name="mossy" tone={1} color="#c06a3d" time="9:38 PM">
            who is in for tonight?
          </ChatMessage>
          <ChatMessage time="9:41 PM">
            Me! Raid starts at eight, bring snacks.
          </ChatMessage>
          <ChatMessage
            name="kestrel"
            tone={3}
            color="#3b8f6b"
            time="9:42 PM"
            isReply
          >
            snacks are packed
          </ChatMessage>
          <ChatInput>Message #general</ChatInput>
        </div>
        <div className="border-mock-line px-2 pt-5 pb-4 @max-2xl:border-t @2xl:border-l">
          <MemberGroup>Online — 3</MemberGroup>
          <Member>
            <Presence size={memberList.size}>
              <Avatar size={memberList.size} />
            </Presence>
            <span className="truncate font-medium">Your Name</span>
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
            <span className="text-mock-ink font-medium">Your Name</span> Me!
            Raid starts at eight, bring snacks.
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
              {name ?? 'Your Name'}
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
      <CirclePlus size={22} aria-hidden className="shrink-0" />
      <span className="min-w-0 flex-1 truncate">{children}</span>
      <Gift size={22} aria-hidden className="shrink-0" />
      <Smile size={22} aria-hidden className="shrink-0" />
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
    <div className="grid @2xl:grid-cols-[17rem_1fr]">
      <div className="px-2 pt-3 pb-4">
        <p className="text-mock-dim px-2 py-2 text-sm/4.5 font-medium">
          Direct Messages
        </p>
        <div className="bg-mock-fill flex h-10.5 items-center gap-3 rounded-lg px-2">
          {/* selected row is translucent, so ring mixes same colors */}
          <Presence
            size={directMessage.size}
            ring="color-mix(in srgb, rgb(151 151 159) 20%, var(--mock-page))"
          >
            <Avatar size={directMessage.size} />
          </Presence>
          <span className="truncate font-medium">Your Name</span>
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
          <p className="mt-2 text-[28px]/9 font-bold">Your Name</p>
          <p className="text-xl/6 font-medium">yourname</p>
          <p className="text-mock-dim mt-3">
            This is the beginning of your direct message history with{' '}
            <b className="font-semibold">Your Name</b>.
          </p>
        </div>
        <ChatMessage time="9:41 PM">Are you on tonight?</ChatMessage>
        <ChatInput>Message @Your Name</ChatInput>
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
    <div className="mx-auto max-w-80 px-2 py-6 @xl:py-10">
      <Channel icon={<Hash size={20} aria-hidden />}>general</Channel>
      <Channel icon={<Hash size={20} aria-hidden />}>screenshots</Channel>
      <Channel icon={<Volume2 size={20} aria-hidden />} isActive>
        Game night
      </Channel>
      <div className="flex flex-col pb-6 pl-8 text-sm font-medium">
        <span className="flex h-8 items-center gap-2 px-2">
          {/* green ring shows who is speaking */}
          <span className="rounded-full shadow-[0_0_0_2px_var(--mock-page),0_0_0_4px_#3d9e60]">
            <Avatar size={voice.size} />
          </span>
          <span className="pl-0.5">Your Name</span>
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
      <div className="bg-mock-raised border-mock-line flex items-center gap-2 rounded-lg border p-2">
        <Presence size={userPanel.size} ring="var(--mock-raised)">
          <Avatar size={userPanel.size} />
        </Presence>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate font-medium">Your Name</p>
          <Meta>Online</Meta>
        </div>
        <span className="text-mock-dim flex gap-3 pr-1">
          <Mic size={20} aria-hidden />
          <Headphones size={20} aria-hidden />
          <Settings size={20} aria-hidden />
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
        who is in for tonight?
      </ChatMessage>
      <ChatMessage time="9:41 PM">
        Me! Raid starts at eight, bring snacks.
      </ChatMessage>
      <ChatMessage
        name="kestrel"
        tone={3}
        color="#3b8f6b"
        time="9:42 PM"
        isReply
      >
        snacks are packed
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
