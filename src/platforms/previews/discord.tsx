import { cn } from 'cn';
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
import type { LucideIcon } from 'lucide-react';
import type { PropsWithChildren, ReactNode } from 'react';

import { Avatar } from '@/components/avatar';
import {
  DisplayName,
  FirstName,
  PreviewText,
  SAMPLE_FIRST_NAME,
  Username
} from '../identity';
import { Meta, Name, Stranger } from '../mock';
import { discord } from '../specs';
import type { PreviewView } from '../types';

const { avatars } = discord;

function Nickname() {
  return <DisplayName sample={SAMPLE_FIRST_NAME.toLowerCase()} />;
}

interface PresenceProps {
  size: number;
  children: ReactNode;
}

// use a mask so the actual row color shows through translucent selections
function Presence({ size, children }: PresenceProps) {
  const isProfile = size >= avatars.popout.size;
  const badge = isProfile ? size * 0.2 : 10;
  const inset = getPresenceInset(size);
  const center = size - inset - badge / 2;
  const radius = badge / 2 + (isProfile ? 6 : 3);

  return (
    <span className="relative block shrink-0">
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

function getPresenceInset(size: number) {
  switch (size) {
    case avatars.fullProfile.size:
      return 8;
    case avatars.popout.size:
      return 4;
    default:
      return 0;
  }
}

function Profile() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-x-4 gap-y-6 px-4 py-6 @2xl:py-10">
      <ProfileCard>
        <p className="bg-mock-fill text-mock-dim mt-4 flex items-center rounded-lg px-3 py-2.5 text-sm">
          <span className="min-w-0 truncate">
            Message @<Username />
          </span>
          <SmileIcon size={20} className="ml-auto shrink-0" />
        </p>
      </ProfileCard>
      <ProfileCard isFull>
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
        <p className="mt-1 text-sm">
          <PreviewText label="Member since">Mar 14, 2019</PreviewText>
        </p>
      </ProfileCard>
    </div>
  );
}

interface ProfileCardProps {
  isFull?: boolean;
  children: ReactNode;
}

function ProfileCard({ isFull, children }: ProfileCardProps) {
  const { size } = isFull ? avatars.fullProfile : avatars.popout;

  return (
    <figure className="max-w-full">
      <figcaption className="text-mock-dim mb-2 text-xs font-medium">
        {isFull ? 'Full profile' : 'Popout'}
      </figcaption>
      <div
        className={cn(
          'bg-mock-raised max-w-full overflow-hidden shadow-[0_8px_24px_rgb(0_0_0/0.14)]',
          isFull ? 'w-100 rounded-[16px]' : 'w-75 rounded-[8px]'
        )}
      >
        <div className={cn('bg-[#5b7f8c]', isFull ? 'h-35' : 'h-26.25')} />
        <div className={isFull ? 'px-8 pb-8' : 'px-4 pb-4'}>
          <div
            className={cn(
              'bg-mock-raised ring-mock-raised w-fit rounded-full ring-6',
              isFull ? '-mt-15' : '-mt-11'
            )}
          >
            <Presence size={size}>
              <Avatar size={size} />
            </Presence>
          </div>
          <Name
            className={cn(
              'block',
              isFull ? 'mt-6 text-2xl/8' : 'mt-2.75 text-xl/6'
            )}
          >
            <Nickname />
          </Name>
          <span className="text-mock-strong block text-sm/4.5">
            <Username />
          </span>
          <p className="mt-3 text-sm/4.5">
            <PreviewText label="Bio">
              in sf. building an ai calendar.
            </PreviewText>
          </p>
          {children}
        </div>
      </div>
    </figure>
  );
}

function ServerChat() {
  const { memberList } = avatars;

  return (
    <div className="bg-mock-surface text-base/5">
      <div className="border-mock-line flex h-12 items-center gap-2 border-b px-4 font-medium">
        <HashIcon size={22} className="text-mock-dim" />
        <PreviewText label="Channel">general</PreviewText>
        <UsersIcon size={22} className="text-mock-dim ml-auto" />
      </div>
      <div className="grid grid-cols-1 @2xl:grid-cols-[1fr_15rem]">
        <div className="flex min-w-0 flex-col justify-end gap-4.25 pt-5">
          <ServerMessages />
          <ChatInput>
            Message #<PreviewText label="Channel">general</PreviewText>
          </ChatInput>
        </div>
        <div className="border-mock-line px-2 pt-5 pb-4 @max-2xl:border-t @2xl:border-l">
          <MemberGroup>
            Online — <PreviewText label="Online">3</PreviewText>
          </MemberGroup>
          <Member>
            <Presence size={memberList.size}>
              <Avatar size={memberList.size} />
            </Presence>
            <span className="truncate font-medium">
              <Nickname />
            </span>
          </Member>
          <Member>
            <Presence size={memberList.size}>
              <Stranger size={memberList.size} tone={3} />
            </Presence>
            <span className="truncate font-medium text-[#3b8f6b]">
              <PreviewText label="Name">kestrel</PreviewText>
            </span>
          </Member>
          <Member>
            <Presence size={memberList.size}>
              <Stranger size={memberList.size} tone={1} />
            </Presence>
            <span className="truncate font-medium text-[#c06a3d]">
              <PreviewText label="Name">mossy</PreviewText>
            </span>
          </Member>
          <MemberGroup>
            Offline — <PreviewText label="Offline">1</PreviewText>
          </MemberGroup>
          <Member className="opacity-40">
            <Stranger size={memberList.size} tone={2} />
            <span className="truncate font-medium">
              <PreviewText label="Name">oldport</PreviewText>
            </span>
          </Member>
        </div>
      </div>
    </div>
  );
}

function ServerMessages() {
  return (
    <>
      <ChatMessage name="mossy" tone={1} color="#c06a3d" time="9:38 PM">
        <PreviewText label="Server message">is the agent live?</PreviewText>
      </ChatMessage>
      <ChatMessage time="9:41 PM">
        <PreviewText label="Server message">
          yeah i’m booking the calls manually
        </PreviewText>
      </ChatMessage>
      <ChatMessage
        name="kestrel"
        tone={3}
        color="#3b8f6b"
        time="9:42 PM"
        isReply
      >
        <PreviewText label="Server message">go to bed</PreviewText>{' '}
        <FirstName sample={SAMPLE_FIRST_NAME.toLowerCase()} />
      </ChatMessage>
    </>
  );
}

function MemberGroup({ children }: PropsWithChildren) {
  return (
    <p className="text-mock-dim px-2 pt-2 pb-1 text-sm/4.5 font-medium">
      {children}
    </p>
  );
}

interface MemberProps {
  className?: string;
  children: ReactNode;
}

function Member({ className, children }: MemberProps) {
  return (
    <div className={cn('flex h-10.5 items-center gap-3 px-2', className)}>
      {children}
    </div>
  );
}

interface ChatMessageProps {
  name?: string;
  tone?: number;
  color?: string;
  time: string;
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
          <span className="border-mock-dim/50 mt-2.5 ml-4.75 h-3 w-8.25 shrink-0 rounded-tl-md border-t-2 border-l-2" />
          <Avatar size={reply.size} />
          <span className="text-mock-dim min-w-0 truncate">
            <span className="text-mock-ink font-medium">
              <Nickname />
            </span>{' '}
            <PreviewText label="Server message">
              yeah i’m booking the calls manually
            </PreviewText>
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
              {name ? (
                <PreviewText label="Name">{name}</PreviewText>
              ) : (
                <Nickname />
              )}
            </span>
            <Meta>{time}</Meta>
          </p>
          <p>{children}</p>
        </div>
      </div>
    </div>
  );
}

function ChatInput({ children }: PropsWithChildren) {
  return (
    <p className="border-mock-line text-mock-dim mock-dark:bg-[#222327] mx-2 mb-2 flex h-14 items-center gap-3 rounded-lg border bg-white px-4">
      <CirclePlusIcon size={22} className="shrink-0" />
      <span className="min-w-0 flex-1 truncate">{children}</span>
      <GiftIcon size={22} className="shrink-0" />
      <SmileIcon size={22} className="shrink-0" />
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
    <div className="grid grid-cols-1 text-base/5 @2xl:grid-cols-[17rem_1fr]">
      <div className="px-2 pt-3 pb-4">
        <p className="text-mock-dim px-2 py-2 text-sm/4.5 font-medium">
          Direct Messages
        </p>
        <Member className="bg-mock-fill rounded-[8px]">
          <Presence size={directMessage.size}>
            <Avatar size={directMessage.size} />
          </Presence>
          <span className="truncate font-medium">
            <Nickname />
          </span>
        </Member>
        {friends.map(({ name, tone }) => (
          <Member key={name} className="text-mock-dim mt-0.5 font-medium">
            <Stranger size={directMessage.size} tone={tone} />
            <PreviewText label="Name">{name}</PreviewText>
          </Member>
        ))}
      </div>
      <div className="bg-mock-surface border-mock-line flex min-w-0 flex-col justify-end gap-4.25 pt-8 @max-2xl:border-t @2xl:border-l">
        <div className="px-4">
          <Avatar size={popout.size} />
          <p className="mt-2 text-[28px]/9 font-bold">
            <Nickname />
          </p>
          <p className="text-xl/6 font-medium">
            <Username />
          </p>
          <p className="text-mock-dim mt-3">
            This is the beginning of your direct message history with{' '}
            <b className="font-semibold">
              <Nickname />
            </b>
            .
          </p>
        </div>
        <ChatMessage time="9:41 PM">
          <PreviewText label="Direct message">
            can you take the 3am shift?
          </PreviewText>
        </ChatMessage>
        <ChatInput>
          Message @<Nickname />
        </ChatInput>
      </div>
    </div>
  );
}

function Voice() {
  const { voice, userPanel } = avatars;

  return (
    <div className="mx-auto max-w-[375px] px-2 py-6 text-base/5 @xl:py-10">
      <Channel Icon={HashIcon}>
        <PreviewText label="Channel">general</PreviewText>
      </Channel>
      <Channel Icon={HashIcon}>
        <PreviewText label="Channel">screenshots</PreviewText>
      </Channel>
      <Channel Icon={Volume2Icon} isActive>
        <PreviewText label="Channel">war room</PreviewText>
      </Channel>
      <div className="flex flex-col pb-6 pl-8 text-sm font-medium">
        <span className="flex h-8 items-center gap-2 px-2">
          <span className="rounded-full shadow-[0_0_0_2px_var(--mock-page),0_0_0_4px_var(--mock-online)]">
            <Avatar size={voice.size} />
          </span>
          <span className="truncate pl-0.5">
            <Nickname />
          </span>
        </span>
        {friends.map(({ name, tone }) => (
          <span
            key={name}
            className="text-mock-dim flex h-8 items-center gap-2 px-2"
          >
            <Stranger size={voice.size} tone={tone} />
            <PreviewText label="Name">{name}</PreviewText>
          </span>
        ))}
      </div>
      <div className="bg-mock-raised border-mock-line flex h-14.5 items-center gap-2 rounded-[8px] border px-2.75">
        <Presence size={userPanel.size}>
          <Avatar size={userPanel.size} />
        </Presence>
        <div className="min-w-0 flex-1 font-medium">
          <p className="text-mock-strong truncate text-base/4.5">
            <Nickname />
          </p>
          <Meta className="mt-0.5 block leading-[13px]">
            <PreviewText label="Status">Online</PreviewText>
          </Meta>
        </div>
        <span className="text-mock-dim flex gap-3 pr-1">
          <MicIcon size={20} />
          <HeadphonesIcon size={20} />
          <SettingsIcon size={20} />
        </span>
      </div>
    </div>
  );
}

interface ChannelProps {
  Icon: LucideIcon;
  isActive?: boolean;
  children: ReactNode;
}

function Channel({ Icon, isActive, children }: ChannelProps) {
  return (
    <p
      className={cn(
        'flex h-8 items-center gap-2 px-2 font-medium',
        !isActive && 'text-mock-dim'
      )}
    >
      <Icon size={20} className="text-mock-dim" />
      {children}
    </p>
  );
}

export function DiscordGlance() {
  return (
    <div className="flex flex-col gap-4.25 py-5">
      <ServerMessages />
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
