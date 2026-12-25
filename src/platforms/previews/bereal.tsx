import {
  CircleUserRoundIcon,
  EllipsisIcon,
  FlameIcon,
  LockIcon,
  MessageSquareIcon,
  SendIcon
} from 'lucide-react';

import { Avatar } from '@/components/avatar';
import { DisplayName, PreviewText, Username } from '../identity';
import { Picture, Stranger } from '../mock';
import { bereal } from '../specs';
import type { PreviewView } from '../types';

const { profile, feed, post, comment } = bereal.avatars;

function Profile() {
  return (
    <div className="mx-auto" style={{ maxWidth: profile.size }}>
      <div className="relative">
        <Avatar size={profile.size} height={profile.height} />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-linear-to-b from-black via-black/45 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 rounded-b-3xl bg-linear-to-t from-black/75 to-transparent px-4 pt-12 pb-4 font-semibold">
          <div className="mb-2 flex h-8 w-fit items-center gap-2 rounded-full bg-[#292929] px-3 text-[15px]">
            <FlameIcon className="size-4 fill-orange-400 text-orange-500" />
            <PreviewText label="Streak">97</PreviewText>
          </div>
          <div className="truncate text-[27px]/8 font-semibold">
            <DisplayName />
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-[15px]/5">
            <span className="truncate">
              @<Username />
            </span>
            <LockIcon className="size-3.5 shrink-0 [&>rect]:fill-current" />
          </div>
        </div>
      </div>
      <div className="p-4 pt-5 text-sm">
        <p className="text-mock-dim">
          <span className="text-mock-ink">
            <PreviewText label="Friends">52</PreviewText>
          </span>{' '}
          friends ·{' '}
          <span className="text-mock-ink">
            <PreviewText label="Followers">4</PreviewText>
          </span>{' '}
          followers
        </p>
        <div className="bg-mock-raised mt-4 flex h-9 items-center justify-center gap-2 rounded-full text-[15px] font-medium text-[#222224]">
          <CircleUserRoundIcon className="size-4" /> Add friend
        </div>
      </div>
    </div>
  );
}

function FeedHeader() {
  return (
    <div className="flex items-center gap-2 px-3 py-2.5">
      <Avatar size={feed.size} />
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm/4 font-semibold">
          <Username />
        </div>
        <p className="text-mock-dim flex gap-1 text-[13px]/4">
          <span className="truncate">
            <PreviewText label="Location">Portland, Pearl District</PreviewText>
          </span>
          ·
          <span className="max-w-1/2 shrink-0 truncate">
            <PreviewText label="Post time">15 hours ago</PreviewText>
          </span>
        </p>
      </div>
      <EllipsisIcon className="size-5 shrink-0" />
    </div>
  );
}

function DualPhoto({ picture }: { picture: string }) {
  return (
    <div className="relative overflow-hidden rounded-[4%]">
      <Picture className={picture} />
      <div className="absolute top-[2%] left-[3%] grid aspect-3/4 w-[30%] place-items-center overflow-hidden rounded-[9%] border-2 border-black bg-[#b9d3c2] *:size-full *:scale-150">
        <Stranger size={40} tone={1} />
      </div>
    </div>
  );
}

function Post({ picture }: { picture: string }) {
  return (
    <article>
      <FeedHeader />
      <div className="relative">
        <DualPhoto picture={picture} />
        <div className="absolute bottom-3 left-3 flex -space-x-1 *:ring-2 *:ring-black">
          <Stranger size={28} tone={2} />
          <Stranger size={28} tone={3} />
        </div>
        <div className="absolute right-4 bottom-4 grid gap-5 drop-shadow-md">
          <SendIcon className="size-6 fill-current" strokeWidth={1} />
          <MessageSquareIcon className="size-6 fill-current" />
        </div>
      </div>
      <div className="px-3 pt-2 pb-5 text-sm/5">
        <p className="text-mock-dim mb-1 flex items-center gap-1.5">
          <MessageSquareIcon className="size-4 fill-current" />
          <span>
            View all <PreviewText label="Comments">2</PreviewText> comments
          </span>
        </p>
        <p>
          <span className="font-semibold">
            <PreviewText label="Name">mira.k</PreviewText>
          </span>{' '}
          <PreviewText label="Comment">where was this?</PreviewText>
        </p>
        <p className="truncate">
          <span className="font-semibold">
            <Username />
          </span>{' '}
          <PreviewText
            label="Reply"
            mentionClassName="text-mock-link font-semibold"
          >
            @mira.k on the way home!
          </PreviewText>
        </p>
      </div>
    </article>
  );
}

export function BerealGlance() {
  return <Post picture="aspect-8/5" />;
}

function Feed() {
  return (
    <div className="mx-auto max-w-[402px]">
      <Post picture="aspect-3/4" />
    </div>
  );
}

function Comments() {
  return (
    <div className="mx-auto max-w-[402px]">
      <div className="border-mock-line bg-mock-fill/30 flex items-center gap-2 border-b px-4 py-3">
        <Avatar size={post.size} />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[15px]/4.5 font-semibold">
            <Username />
          </div>
          <p className="text-mock-dim text-[13px]/4">On time</p>
        </div>
        <SendIcon className="size-5" />
        <EllipsisIcon className="ml-5 size-5" />
      </div>
      <div className="mx-auto w-[137px] py-3">
        <DualPhoto picture="aspect-3/4" />
      </div>
      <div className="border-mock-line border-y px-4 pt-2 pb-5">
        <SectionTitle label="RealMojis" />
        <div className="flex gap-4">
          {['mira.k', 'jules.w'].map((name, index) => (
            <div
              key={name}
              className="relative text-center text-[11px] font-semibold"
            >
              <Stranger size={66} tone={index + 2} />
              <span className="absolute right-0 bottom-5 text-xl">
                {index ? '⚡' : '👍'}
              </span>
              <p className="mt-1">
                <PreviewText label="Name">{name}</PreviewText>
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="px-4 pt-2 pb-5 text-[15px]/4.5">
        <SectionTitle label="Comments" />
        <div className="flex gap-2">
          <Stranger size={comment.size} tone={2} />
          <div className="min-w-0">
            <div className="mb-1 flex gap-2 text-[13px]/4">
              <span className="truncate font-semibold">
                <PreviewText label="Name">mira.k</PreviewText>
              </span>
              <span className="text-mock-dim shrink-0">5m ago</span>
            </div>
            <PreviewText label="Comment">where was this?</PreviewText>
            <p className="text-mock-dim mt-1 text-[13px]">Reply</p>
          </div>
        </div>
        <div className="mt-5 flex gap-2">
          <Avatar size={comment.size} />
          <div className="min-w-0">
            <div className="mb-1 flex gap-2 text-[13px]/4">
              <span className="truncate font-semibold">
                <Username />
              </span>
              <span className="text-mock-dim shrink-0">2m ago</span>
            </div>
            <PreviewText
              label="Reply"
              mentionClassName="text-mock-link font-semibold"
            >
              @mira.k on the way home!
            </PreviewText>
            <p className="text-mock-dim mt-1 text-[13px]">Reply</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ label }: { label: string }) {
  return (
    <h3 className="mb-4 flex items-center gap-2 text-xl/6 font-bold">
      {label}
      <span className="text-mock-dim text-[13px] font-semibold">
        <PreviewText label={label}>2</PreviewText>
      </span>
    </h3>
  );
}

export const berealViews: Array<PreviewView> = [
  { id: 'profile', label: 'Profile', Component: Profile },
  { id: 'feed', label: 'Feed', Component: Feed },
  { id: 'comments', label: 'Comments', Component: Comments }
];
