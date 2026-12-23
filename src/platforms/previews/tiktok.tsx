import { Bookmark, Heart, MessageCircleMore, Plus, Share2 } from 'lucide-react';

import { Avatar } from '@/components/avatar';
import { Bar, Meta, Name, Picture, Stranger } from '../mock';
import { tiktok } from '../specs';
import type { PreviewView } from '../types';

const { avatars } = tiktok;

function Profile() {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex flex-wrap items-center gap-6">
        <Avatar size={avatars.profile.size} />
        <div className="flex flex-col gap-4">
          <p className="flex items-baseline gap-3">
            <Name className="text-2xl">yourname</Name>
            <span className="text-lg">Your name</span>
          </p>
          <p className="text-mock-dim flex flex-wrap gap-x-5">
            <span>
              <b className="text-mock-ink">305</b> Following
            </span>
            <span>
              <b className="text-mock-ink">612</b> Followers
            </span>
            <span>
              <b className="text-mock-ink">4.8K</b> Likes
            </span>
          </p>
          <Bar className="w-56" />
        </div>
      </div>
      <div className="mt-8 grid grid-cols-3 gap-3 @xl:grid-cols-4">
        {[1, 0, 2].map((variant) => (
          <Picture
            key={variant}
            variant={variant}
            className="aspect-[3/4] rounded"
          />
        ))}
        <Picture className="aspect-[3/4] rounded @max-xl:hidden" variant={1} />
      </div>
    </div>
  );
}

function Video() {
  return (
    <div className="flex items-end justify-center gap-4">
      <div className="relative w-64 overflow-hidden rounded-2xl">
        <Picture className="aspect-[9/16]" variant={1} />
        <p className="text-mock-ink absolute inset-x-4 bottom-4 text-sm">
          <Name className="block">yourname</Name>
          Morning walk, no filter
        </p>
      </div>
      <div className="text-mock-ink flex flex-col items-center gap-5 pb-2">
        <span className="relative mb-2 block">
          <Avatar size={avatars.video.size} />
          <span className="absolute -bottom-2.5 left-1/2 grid size-6 -translate-x-1/2 place-items-center rounded-full bg-(--mock-accent) text-white">
            <Plus size={16} strokeWidth={3} aria-hidden />
          </span>
        </span>
        {[Heart, MessageCircleMore, Bookmark, Share2].map((Icon, index) => (
          <span
            key={index}
            className="bg-mock-raised grid size-12 place-items-center rounded-full"
          >
            <Icon size={22} aria-hidden />
          </span>
        ))}
      </div>
    </div>
  );
}

function Comments() {
  const { comment, reply } = avatars;

  return (
    <div className="mx-auto flex max-w-lg flex-col gap-6">
      <div className="flex gap-3">
        <Stranger size={comment.size} tone={1} />
        <div className="flex flex-1 flex-col gap-2 pt-1">
          <Bar className="w-24" />
          <Bar className="w-4/5" />
        </div>
      </div>
      <div className="flex gap-3">
        <Avatar size={comment.size} />
        <div className="flex-1">
          <Name className="text-mock-dim block">yourname</Name>
          <p>The ending got me</p>
          <Meta>2h, Reply</Meta>
          <div className="mt-4 flex gap-2">
            <Stranger size={reply.size} tone={3} />
            <div className="flex flex-1 flex-col gap-2">
              <Bar className="w-20" />
              <Bar className="w-1/2" />
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <Avatar size={reply.size} />
            <div>
              <Name className="text-mock-dim block">yourname</Name>
              <p>Every single time</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex gap-3">
        <Stranger size={comment.size} tone={2} />
        <div className="flex flex-1 flex-col gap-2 pt-1">
          <Bar className="w-28" />
          <Bar className="w-3/5" />
        </div>
      </div>
    </div>
  );
}

function Messages() {
  const { inbox, message } = avatars;

  return (
    <div className="grid @xl:grid-cols-[16rem_1fr]">
      <div className="border-mock-line @max-xl:border-b @max-xl:pb-4 @xl:border-r @xl:pr-4">
        <div className="bg-mock-raised flex items-center gap-3 rounded-lg p-3">
          <Avatar size={inbox.size} />
          <div>
            <Name className="block text-base">Your name</Name>
            <Meta>You have to see this one</Meta>
          </div>
        </div>
        {[2, 0, 1].map((tone) => (
          <div key={tone} className="flex items-center gap-3 p-3">
            <Stranger size={inbox.size} tone={tone} />
            <div className="flex flex-1 flex-col gap-2">
              <Bar className="w-24" />
              <Bar className="w-32" />
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-4 @max-xl:pt-6 @xl:pl-6">
        <div className="flex items-start gap-3">
          <Avatar size={message.size} />
          <p className="bg-mock-fill rounded-xl px-3 py-2">
            You have to see this one
          </p>
        </div>
        <div className="flex items-start justify-end gap-3">
          <p className="rounded-xl bg-(--mock-accent) px-3 py-2 text-white">
            Watching now
          </p>
          <Stranger size={message.size} tone={1} />
        </div>
      </div>
    </div>
  );
}

export const tiktokViews: Array<PreviewView> = [
  { id: 'profile', label: 'Profile', Component: Profile },
  { id: 'video', label: 'Video', Component: Video },
  { id: 'comments', label: 'Comments', Component: Comments },
  { id: 'messages', label: 'Messages', Component: Messages }
];
