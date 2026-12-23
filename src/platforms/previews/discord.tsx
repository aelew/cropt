import type { ReactNode } from 'react';

import { Avatar } from '@/components/avatar';
import { Bar, Meta, Name, Picture, Stranger } from '../mock';
import { discord } from '../specs';
import type { PreviewView } from '../types';

const { avatars } = discord;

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
  const badge = size >= 80 ? size * 0.2 : 10;
  const gap = size >= 80 ? 6 : 3;

  return (
    <span className="relative block w-fit shrink-0">
      {children}
      <span
        className="absolute rounded-full bg-[#2f9e5f]"
        style={{
          width: badge,
          height: badge,
          right: size >= 80 ? size * 0.04 : -1,
          bottom: size >= 80 ? size * 0.04 : -1,
          boxShadow: `0 0 0 ${gap}px ${ring}`
        }}
      />
    </span>
  );
}

function Profile() {
  const { popout, fullProfile } = avatars;

  return (
    <div className="flex flex-wrap items-start justify-center gap-8">
      <ProfileCard size={popout.size} className="w-75" banner="h-[105px]" />
      <ProfileCard
        size={fullProfile.size}
        className="w-full max-w-90"
        banner="h-[120px]"
      />
    </div>
  );
}

interface ProfileCardProps {
  size: number;
  className: string;
  banner: string;
}

function ProfileCard({ size, className, banner }: ProfileCardProps) {
  return (
    <div className={`bg-mock-raised overflow-hidden rounded-lg ${className}`}>
      <div className={`${banner} bg-(--mock-accent)`} />
      <div className="px-4 pb-5">
        <div
          className="border-mock-raised w-fit rounded-full border-6"
          style={{ marginTop: -(size / 2 + 6), marginLeft: -6 }}
        >
          <Presence size={size} ring="var(--mock-raised)">
            <Avatar size={size} />
          </Presence>
        </div>
        <Name className="mt-2 block text-xl">Your name</Name>
        <span className="text-sm">yourname</span>
        <div className="mt-4 flex flex-col gap-2">
          <Bar className="w-4/5" />
          <Bar className="w-3/5" />
        </div>
      </div>
    </div>
  );
}

function ServerChat() {
  const { message, reply, memberList } = avatars;

  return (
    <div className="grid gap-8 @xl:grid-cols-[1fr_12rem]">
      <div className="flex min-w-0 flex-col gap-6">
        <ChatMessage avatar={<Stranger size={message.size} tone={2} />}>
          <Bar className="mt-1 w-24 opacity-70" />
          <Bar className="mt-3 w-3/4" />
        </ChatMessage>
        <ChatMessage avatar={<Avatar size={message.size} />}>
          <Name className="text-base font-medium">Your name</Name>{' '}
          <Meta>Today at 9:41</Meta>
          <p>Raid starts at eight, bring snacks.</p>
        </ChatMessage>
        <div>
          <div className="mb-1 flex items-center gap-1 pl-5">
            <span className="border-mock-fill mt-2 h-3 w-8 shrink-0 rounded-tl-md border-t-2 border-l-2" />
            <Avatar size={reply.size} />
            <span className="text-mock-dim truncate text-sm">
              <span className="font-medium">Your name</span> Raid starts at
              eight, bring snacks.
            </span>
          </div>
          <ChatMessage avatar={<Stranger size={message.size} tone={1} />}>
            <Bar className="mt-1 w-28 opacity-70" />
            <Bar className="mt-3 w-2/5" />
          </ChatMessage>
        </div>
      </div>
      <div className="border-mock-line flex flex-col gap-3 @max-xl:border-t @max-xl:pt-6 @xl:border-l @xl:pl-5">
        <Meta className="block font-medium">Online, 3</Meta>
        <div className="flex items-center gap-3">
          <Presence size={memberList.size}>
            <Avatar size={memberList.size} />
          </Presence>
          <span className="text-base font-medium">Your name</span>
        </div>
        {[1, 2].map((tone) => (
          <div key={tone} className="flex items-center gap-3">
            <Presence size={memberList.size}>
              <Stranger size={memberList.size} tone={tone} />
            </Presence>
            <Bar className="w-20" />
          </div>
        ))}
      </div>
    </div>
  );
}

interface ChatMessageProps {
  avatar: ReactNode;
  children: ReactNode;
}

function ChatMessage({ avatar, children }: ChatMessageProps) {
  return (
    <div className="flex gap-4">
      {avatar}
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

function DirectMessages() {
  const { directMessage, popout, message } = avatars;

  return (
    <div className="grid gap-8 @xl:grid-cols-[14rem_1fr]">
      <div className="border-mock-line flex flex-col gap-1 @max-xl:border-b @max-xl:pb-6 @xl:border-r @xl:pr-4">
        <div className="bg-mock-fill flex items-center gap-3 rounded-lg px-2 py-1.5">
          <Presence size={directMessage.size} ring="var(--mock-fill)">
            <Avatar size={directMessage.size} />
          </Presence>
          <span className="text-base font-medium">Your name</span>
        </div>
        {[3, 0, 2].map((tone) => (
          <div key={tone} className="flex items-center gap-3 px-2 py-1.5">
            <Stranger size={directMessage.size} tone={tone} />
            <Bar className="w-24" />
          </div>
        ))}
      </div>
      <div>
        <Avatar size={popout.size} />
        <Name className="mt-3 block text-2xl">Your name</Name>
        <p className="text-mock-dim mt-1 text-sm">
          This is the start of your conversation.
        </p>
        <div className="mt-8">
          <ChatMessage avatar={<Avatar size={message.size} />}>
            <Name className="text-base font-medium">Your name</Name>{' '}
            <Meta>Today at 9:41</Meta>
            <p>Are you on tonight?</p>
          </ChatMessage>
        </div>
      </div>
    </div>
  );
}

function Voice() {
  const { voice } = avatars;

  return (
    <div className="mx-auto flex max-w-72 flex-col gap-1">
      <span className="mb-2 block font-medium">Game night</span>
      <div className="bg-mock-raised flex items-center gap-2 rounded-md py-1 pr-2 pl-6">
        <span className="rounded-full shadow-[0_0_0_2px_#2f9e5f]">
          <Avatar size={voice.size} />
        </span>
        <span className="text-sm font-medium">Your name</span>
      </div>
      {[1, 2, 3].map((tone) => (
        <div key={tone} className="flex items-center gap-2 py-1 pr-2 pl-6">
          <Stranger size={voice.size} tone={tone} />
          <Bar className="w-20" />
        </div>
      ))}
      <Picture className="mt-6 aspect-video rounded-lg" />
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
