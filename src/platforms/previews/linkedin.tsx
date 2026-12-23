import { MessageSquareText, Repeat2, Send, ThumbsUp } from 'lucide-react';
import type { ReactNode } from 'react';

import { Avatar } from '@/components/avatar';
import { Bar, Meta, Name, Picture, Stranger } from '../mock';
import { linkedin } from '../specs';
import type { PreviewView } from '../types';

const { avatars } = linkedin;

function Profile() {
  return (
    <div className="mx-auto max-w-[780px]">
      <Picture className="aspect-[4/1] rounded-t-lg" />
      <div className="px-6">
        <div className="-mt-26 w-fit rounded-full border-4 border-(--mock-surface)">
          <Avatar size={avatars.profile.size} />
        </div>
        <Name className="mt-3 block text-2xl">Your name</Name>
        <p className="mt-1">Product designer at Fieldnote Studio</p>
        <Meta className="mt-2 block text-sm">
          Lisbon, Portugal, 500+ connections
        </Meta>
        <div className="mt-4 flex gap-2 text-sm font-semibold">
          <span className="rounded-full bg-(--mock-accent) px-4 py-1.5 text-white">
            Connect
          </span>
          <span className="border-mock-dim rounded-full border px-4 py-1.5">
            Message
          </span>
        </div>
      </div>
    </div>
  );
}

function Feed() {
  const { sidebar, post } = avatars;

  return (
    <div className="grid items-start gap-6 @xl:grid-cols-[14rem_1fr]">
      <aside className="border-mock-line overflow-hidden rounded-lg border pb-5">
        <Picture className="h-14" />
        <div className="px-3">
          <div className="-mt-9.5 w-fit rounded-full border-2 border-(--mock-surface)">
            <Avatar size={sidebar.size} />
          </div>
          <Name className="mt-2 block text-lg">Your name</Name>
          <Meta>Product designer at Fieldnote Studio</Meta>
        </div>
      </aside>
      <article className="border-mock-line rounded-lg border p-4">
        <header className="flex gap-2">
          <Avatar size={post.size} />
          <div>
            <Name className="block">Your name</Name>
            <Meta className="block">Product designer at Fieldnote Studio</Meta>
            <Meta className="block">2h</Meta>
          </div>
        </header>
        <p className="mt-3 text-sm">
          We are hiring a second designer. Tell me what you are proud of.
        </p>
        <Picture className="mt-3 aspect-[16/9]" />
        <div className="text-mock-dim flex justify-around pt-4">
          <ThumbsUp size={20} aria-hidden />
          <MessageSquareText size={20} aria-hidden />
          <Repeat2 size={20} aria-hidden />
          <Send size={20} aria-hidden />
        </div>
      </article>
    </div>
  );
}

function Comments() {
  const { comment } = avatars;

  return (
    <div className="mx-auto flex max-w-[555px] flex-col gap-5">
      <Comment avatar={<Stranger size={comment.size} tone={2} />}>
        <Bar className="w-32" />
        <Bar className="w-4/5" />
      </Comment>
      <Comment avatar={<Avatar size={comment.size} />}>
        <div>
          <Name className="block">Your name</Name>
          <Meta>Product designer at Fieldnote Studio</Meta>
        </div>
        <p className="text-sm">
          Congratulations to the team. The handover notes alone are worth
          reading.
        </p>
      </Comment>
      <Comment avatar={<Stranger size={comment.size} tone={1} />}>
        <Bar className="w-28" />
        <Bar className="w-3/5" />
      </Comment>
    </div>
  );
}

interface CommentProps {
  avatar: ReactNode;
  children: ReactNode;
}

function Comment({ avatar, children }: CommentProps) {
  return (
    <div className="flex gap-2">
      {avatar}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        {children}
        <Meta className="block font-semibold">Like, Reply</Meta>
      </div>
    </div>
  );
}

function Messages() {
  const { inbox, message } = avatars;

  return (
    <div className="grid @xl:grid-cols-[17rem_1fr]">
      <div className="border-mock-line @max-xl:border-b @max-xl:pb-4 @xl:border-r @xl:pr-4">
        <div className="bg-mock-raised flex items-center gap-2 border-l-4 border-(--mock-accent) p-3">
          <Avatar size={inbox.size} />
          <div className="min-w-0">
            <Name className="block text-base">Your name</Name>
            <Meta>Happy to talk on Friday</Meta>
          </div>
        </div>
        {[0, 2, 3].map((tone) => (
          <div key={tone} className="flex items-center gap-2 p-3 pl-4">
            <Stranger size={inbox.size} tone={tone} />
            <div className="flex flex-1 flex-col gap-2">
              <Bar className="w-28" />
              <Bar className="w-20" />
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-6 @max-xl:pt-6 @xl:pl-6">
        <div className="flex gap-2">
          <Stranger size={message.size} tone={1} />
          <div className="flex flex-1 flex-col gap-2 pt-1">
            <Bar className="w-24" />
            <Bar className="w-3/4" />
          </div>
        </div>
        <div className="flex gap-2">
          <Avatar size={message.size} />
          <div>
            <Name>Your name</Name> <Meta>9:41</Meta>
            <p className="mt-1 text-sm">Happy to talk on Friday</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export const linkedinViews: Array<PreviewView> = [
  { id: 'profile', label: 'Profile', Component: Profile },
  { id: 'feed', label: 'Feed', Component: Feed },
  { id: 'comments', label: 'Comments', Component: Comments },
  { id: 'messages', label: 'Messages', Component: Messages }
];
