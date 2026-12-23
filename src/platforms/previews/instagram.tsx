import { Bookmark, Heart, MessageCircle, Send } from 'lucide-react';

import { Avatar } from '@/components/avatar';
import { Bar, Meta, Name, Picture, Stranger } from '../mock';
import { instagram } from '../specs';
import type { PreviewView } from '../types';

const { avatars } = instagram;

function Profile() {
  return (
    <div className="mx-auto max-w-2xl">
      <div className="flex items-center gap-4 @xl:gap-16 @xl:pl-10">
        <Avatar size={avatars.profile.size} />
        <div className="flex min-w-0 flex-col gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Name className="text-lg font-normal @xl:text-xl">yourname</Name>
            <span className="bg-mock-fill rounded-lg px-4 py-1.5 text-sm font-semibold">
              Edit profile
            </span>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-1 text-sm">
            <span>
              <b className="font-semibold">48</b> posts
            </span>
            <span>
              <b className="font-semibold">612</b> followers
            </span>
            <span>
              <b className="font-semibold">305</b> following
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <Name className="block">Your name</Name>
            <Bar className="w-full max-w-44" />
            <Bar className="w-28" />
          </div>
        </div>
      </div>
      <div className="border-mock-line mt-10 grid grid-cols-3 gap-1 border-t pt-4">
        {[0, 1, 2].map((variant) => (
          <Picture key={variant} variant={variant} className="aspect-[4/5]" />
        ))}
      </div>
    </div>
  );
}

function Feed() {
  return (
    <article className="mx-auto max-w-[468px]">
      <header className="flex items-center gap-3 pb-3">
        <Avatar size={avatars.post.size} />
        <Name>yourname</Name>
        <Meta className="-ml-1">2h</Meta>
      </header>
      <Picture className="aspect-square rounded-sm" />
      <div className="flex gap-4 py-3">
        <Heart size={24} aria-hidden />
        <MessageCircle size={24} aria-hidden />
        <Send size={24} aria-hidden />
        <Bookmark size={24} aria-hidden className="ml-auto" />
      </div>
      <p className="text-sm">
        <Name>yourname</Name> Back from the hills.
      </p>
    </article>
  );
}

function Comments() {
  return (
    <div className="mx-auto flex max-w-[468px] flex-col gap-6">
      <Comment avatar={<Stranger size={avatars.comment.size} tone={1} />}>
        <Bar className="w-3/4" />
        <Bar className="w-2/5" />
      </Comment>
      <Comment avatar={<Avatar size={avatars.comment.size} />}>
        <p className="text-sm">
          <Name>yourname</Name> Where was this taken? The light is great.
        </p>
      </Comment>
      <Comment avatar={<Stranger size={avatars.comment.size} tone={2} />}>
        <Bar className="w-3/5" />
      </Comment>
      <Comment avatar={<Avatar size={avatars.comment.size} />}>
        <p className="text-sm">
          <Name>yourname</Name> Adding it to my list.
        </p>
      </Comment>
      <Comment avatar={<Stranger size={avatars.comment.size} tone={3} />}>
        <Bar className="w-4/5" />
        <Bar className="w-1/2" />
      </Comment>
    </div>
  );
}

interface CommentProps extends React.PropsWithChildren {
  avatar: React.ReactNode;
}

function Comment({ avatar, children }: CommentProps) {
  return (
    <div className="flex gap-3">
      {avatar}
      <div className="flex min-w-0 flex-1 flex-col gap-2 pt-1">
        {children}
        <Meta className="block">3h</Meta>
      </div>
      <Heart size={12} aria-hidden className="text-mock-dim mt-2" />
    </div>
  );
}

function Messages() {
  const { inbox, chatHeader, message } = avatars;

  return (
    <div className="grid @xl:grid-cols-[15rem_1fr]">
      <div className="border-mock-line flex flex-col gap-4 pb-6 @xl:border-r @xl:pr-5 @xl:pb-0">
        <div className="bg-mock-raised -mx-2 flex items-center gap-3 rounded-lg p-2">
          <Avatar size={inbox.size} />
          <div className="min-w-0">
            <Name className="block font-normal">Your name</Name>
            <Meta>See you there</Meta>
          </div>
        </div>
        {[1, 2, 3].map((tone) => (
          <div key={tone} className="flex items-center gap-3">
            <Stranger size={inbox.size} tone={tone} />
            <div className="flex flex-1 flex-col gap-2">
              <Bar className="w-24" />
              <Bar className="w-16" />
            </div>
          </div>
        ))}
      </div>
      <div className="border-mock-line @max-xl:border-t @max-xl:pt-4 @xl:pl-5">
        <div className="border-mock-line flex items-center gap-3 border-b pb-4">
          <Avatar size={chatHeader.size} />
          <Name className="text-base">Your name</Name>
        </div>
        <div className="flex flex-col gap-2 pt-8">
          <p className="ml-auto w-fit rounded-[18px] bg-(--mock-accent) px-3 py-2 text-sm text-white">
            Trailhead at nine?
          </p>
          <div className="flex items-end gap-2">
            <Avatar size={message.size} />
            <p className="bg-mock-fill rounded-[18px] px-3 py-2 text-sm">
              See you there
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export const instagramViews: Array<PreviewView> = [
  { id: 'profile', label: 'Profile', Component: Profile },
  { id: 'feed', label: 'Feed', Component: Feed },
  { id: 'comments', label: 'Comments', Component: Comments },
  { id: 'messages', label: 'Messages', Component: Messages }
];
