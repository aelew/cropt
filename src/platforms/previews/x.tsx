import { ChartNoAxesColumn, Heart, MessageCircle, Repeat2 } from 'lucide-react';
import type { ReactNode } from 'react';

import { Avatar } from '@/components/avatar';
import { Bar, Meta, Name, Picture, Stranger } from '../mock';
import { x } from '../specs';
import type { PreviewView } from '../types';

const { avatars } = x;

const column = 'mx-auto max-w-[598px]';

function Profile() {
  return (
    <div className={column}>
      <Picture className="aspect-[3/1]" />
      <div className="flex items-start justify-between px-4 pt-3">
        <div className="-mt-20 rounded-full border-4 border-(--mock-surface)">
          <Avatar size={avatars.profile.size} />
        </div>
        <span className="border-mock-line rounded-full border px-4 py-2 text-sm font-semibold">
          Edit profile
        </span>
      </div>
      <div className="flex flex-col gap-3 px-4 pt-3">
        <div>
          <Name className="block text-xl">Your name</Name>
          <span className="text-mock-dim text-[15px]">@yourname</span>
        </div>
        <Bar className="w-3/4" />
        <p className="text-mock-dim flex gap-5 text-sm">
          <span>
            <b className="text-mock-ink font-semibold">305</b> Following
          </span>
          <span>
            <b className="text-mock-ink font-semibold">612</b> Followers
          </span>
        </p>
      </div>
    </div>
  );
}

interface PostProps {
  avatar: ReactNode;
  byline?: ReactNode;
  /** Draws the line that joins a post to its reply. */
  isThreaded?: boolean;
  children: ReactNode;
}

function Post({ avatar, byline, isThreaded, children }: PostProps) {
  return (
    <article className="flex gap-2 px-4 pt-3">
      <div className="flex flex-col items-center gap-1">
        {avatar}
        {isThreaded && <span className="bg-mock-line w-0.5 flex-1" />}
      </div>
      <div className="min-w-0 flex-1 pb-3 text-[15px]">
        {byline ?? <Bar className="mt-1.5 mb-4 w-32" />}
        {children}
        <div className="text-mock-dim mt-3 flex max-w-md justify-between">
          <MessageCircle size={18} aria-hidden />
          <Repeat2 size={18} aria-hidden />
          <Heart size={18} aria-hidden />
          <ChartNoAxesColumn size={18} aria-hidden />
        </div>
      </div>
    </article>
  );
}

const visitorByline = (
  <p>
    <Name className="text-[15px]">Your name</Name>{' '}
    <span className="text-mock-dim">@yourname 2h</span>
  </p>
);

function Timeline() {
  const { post, quote } = avatars;

  return (
    <div className={`${column} divide-mock-line divide-y`}>
      <Post avatar={<Avatar size={post.size} />} byline={visitorByline}>
        <p>Small update: new picture, same person.</p>
      </Post>
      <Post avatar={<Stranger size={post.size} tone={1} />}>
        <Bar className="w-4/5" />
        <div className="border-mock-line mt-3 rounded-2xl border p-3">
          <p className="flex items-center gap-1">
            <Avatar size={quote.size} />
            <Name className="text-[15px]">Your name</Name>
            <span className="text-mock-dim truncate">@yourname</span>
          </p>
          <p className="mt-1">Small update: new picture, same person.</p>
        </div>
      </Post>
      <Post avatar={<Stranger size={post.size} tone={2} />}>
        <Bar className="w-3/4" />
        <Bar className="mt-2 w-2/5" />
      </Post>
    </div>
  );
}

function Replies() {
  const { reply } = avatars;

  return (
    <div className={column}>
      <Post avatar={<Stranger size={reply.size} tone={3} />} isThreaded>
        <Bar className="w-4/5" />
        <Bar className="mt-2 w-3/5" />
      </Post>
      <Post avatar={<Avatar size={reply.size} />} byline={visitorByline}>
        <p>This is the best explanation I have read.</p>
      </Post>
      <div className="border-mock-line border-t">
        <Post avatar={<Stranger size={reply.size} tone={0} />}>
          <Bar className="w-1/2" />
        </Post>
      </div>
    </div>
  );
}

function Messages() {
  const { inbox, chatIntro } = avatars;

  return (
    <div className="grid @xl:grid-cols-[16rem_1fr]">
      <div className="border-mock-line flex flex-col gap-1 @max-xl:border-b @max-xl:pb-6 @xl:border-r @xl:pr-4">
        <div className="bg-mock-raised flex gap-3 rounded-lg p-3">
          <Avatar size={inbox.size} />
          <div className="min-w-0 text-[15px]">
            <Name className="block text-[15px]">Your name</Name>
            <Meta className="text-sm">Sent the file over</Meta>
          </div>
        </div>
        {[1, 2, 3].map((tone) => (
          <div key={tone} className="flex items-center gap-3 p-3">
            <Stranger size={inbox.size} tone={tone} />
            <div className="flex flex-1 flex-col gap-2">
              <Bar className="w-24" />
              <Bar className="w-32" />
            </div>
          </div>
        ))}
      </div>
      <div className="@max-xl:pt-6 @xl:pl-6">
        <div className="border-mock-line flex flex-col items-center border-b pb-6 text-center">
          <Avatar size={chatIntro.size} />
          <Name className="mt-2 text-[15px]">Your name</Name>
          <span className="text-mock-dim text-[15px]">@yourname</span>
        </div>
        <div className="flex flex-col gap-2 pt-6 text-[15px]">
          <p className="bg-mock-fill w-fit rounded-3xl px-4 py-3">
            Sent the file over
          </p>
          <p className="ml-auto w-fit rounded-3xl bg-(--mock-accent) px-4 py-3 text-white">
            Got it, thanks
          </p>
        </div>
      </div>
    </div>
  );
}

export const xViews: Array<PreviewView> = [
  { id: 'profile', label: 'Profile', Component: Profile },
  { id: 'timeline', label: 'Timeline', Component: Timeline },
  { id: 'replies', label: 'Replies', Component: Replies },
  { id: 'messages', label: 'Messages', Component: Messages }
];
