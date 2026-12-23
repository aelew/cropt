import {
  Bookmark,
  Ellipsis,
  Grid3x3,
  Heart,
  Images,
  Info,
  MessageCircle,
  Phone,
  Repeat2,
  Send,
  Smile,
  SquareUser,
  Video
} from 'lucide-react';
import type { ReactNode } from 'react';

import { Avatar } from '@/components/avatar';
import { Meta, Name, Picture, Stranger } from '../mock';
import { instagram } from '../specs';
import type { PreviewView } from '../types';

const { avatars } = instagram;

const button = 'rounded-lg px-4 py-1.75 text-center text-sm/4.5 font-semibold';

function Profile() {
  return (
    <div className="mx-auto max-w-[935px] pt-6 @2xl:pt-10">
      <div className="flex items-start gap-5 px-4 @2xl:gap-16 @2xl:px-10 @3xl:gap-24">
        <Avatar size={avatars.profile.size} />
        <div className="min-w-0 flex-1 pt-3 @2xl:pt-0">
          <p className="truncate text-xl/[25px]">yourname</p>
          <Stats className="mt-7 flex gap-10 text-base/5 @max-2xl:hidden" />
          <Bio className="mt-5 @max-2xl:hidden" />
          <div className="mt-4 flex max-w-80 gap-2 @max-2xl:flex-col">
            <span className={`${button} bg-mock-accent flex-1 text-white`}>
              Follow
            </span>
            <span
              className={`${button} bg-mock-fill mock-dark:text-white flex-1 text-[#0c1014]`}
            >
              Message
            </span>
          </div>
        </div>
      </div>
      <Bio className="mt-5 px-4 @2xl:hidden" />

      <div className="mt-7 flex gap-6 overflow-hidden px-4 @2xl:mt-10 @2xl:gap-14 @2xl:px-10">
        {['Hiking', 'Sailing', 'Cabin', 'Lisbon', 'Coffee'].map(
          (label, index) => (
            <div key={label} className="shrink-0 text-center">
              <span className="border-mock-line block rounded-full border p-1">
                <Picture
                  variant={index}
                  className="size-19.25 w-auto! rounded-full"
                />
              </span>
              <span className="mt-2 block text-xs/4 font-semibold">
                {label}
              </span>
            </div>
          )
        )}
      </div>

      <Stats className="border-mock-line mt-6 flex justify-around border-t py-3 text-center text-sm/4.5 @2xl:hidden [&_b]:block" />
      <div className="border-mock-line flex justify-around border-t @2xl:mt-8 @2xl:justify-center @2xl:gap-24">
        <span className="border-mock-ink -mt-px border-t px-6 py-3.5">
          <Grid3x3 size={22} aria-hidden />
        </span>
        <span className="text-mock-dim px-6 py-3.5">
          <Bookmark size={22} aria-hidden />
        </span>
        <span className="text-mock-dim px-6 py-3.5">
          <SquareUser size={22} aria-hidden />
        </span>
      </div>
      <div className="grid grid-cols-3 gap-px">
        {[0, 2, 1].map((variant) => (
          <div key={variant} className="relative">
            <Picture variant={variant} className="aspect-[3/4]" />
            {variant === 2 && (
              <Images
                size={20}
                aria-hidden
                className="absolute top-2 right-2 text-white"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

interface BlockProps {
  className: string;
}

function Stats({ className }: BlockProps) {
  return (
    <p className={className}>
      <span className="text-mock-dim">
        <b className="text-mock-ink font-semibold">48</b> posts
      </span>
      <span className="text-mock-dim">
        <b className="text-mock-ink font-semibold">612</b> followers
      </span>
      <span className="text-mock-dim">
        <b className="text-mock-ink font-semibold">305</b> following
      </span>
    </p>
  );
}

function Bio({ className }: BlockProps) {
  return (
    <div className={`text-sm/4.5 ${className}`}>
      <Name className="block">Your Name</Name>
      <p>Potter, slow hiker, faster eater</p>
      <p>New work every month</p>
    </div>
  );
}

interface PostProps {
  picture: string;
}

function Post({ picture }: PostProps) {
  return (
    <article className="text-sm/4.5">
      <header className="flex items-center gap-3 px-3 py-3 @[470px]:px-1">
        {/* story ring sits outside the 32 px picture */}
        <span className="-m-1.25 rounded-full bg-[conic-gradient(from_200deg,#fdc83c,#f5503f,#d32c9b,#9b36c9,#fdc83c)] p-0.5">
          <span className="bg-mock-surface block rounded-full p-0.75">
            <Avatar size={avatars.post.size} />
          </span>
        </span>
        <p className="min-w-0 truncate">
          <Name>yourname</Name> <span className="text-mock-dim">• 2h</span>
        </p>
        <Ellipsis size={22} aria-hidden className="ml-auto" />
      </header>
      <Picture className={`@[470px]:rounded-[4px] ${picture}`} />
      <div className="px-3 pt-3 pb-4 @[470px]:px-0">
        <div className="flex items-center gap-4 font-semibold">
          <Count icon={<Heart size={24} aria-hidden />}>128</Count>
          <Count icon={<MessageCircle size={24} aria-hidden />}>14</Count>
          <Repeat2 size={24} aria-hidden />
          <Send size={22} aria-hidden />
          <Bookmark size={24} aria-hidden className="ml-auto" />
        </div>
        <p className="mt-3">
          <Name>yourname</Name> Back from the hills.
        </p>
      </div>
    </article>
  );
}

interface CountProps {
  icon: ReactNode;
  children: ReactNode;
}

function Count({ icon, children }: CountProps) {
  return (
    <span className="flex items-center gap-1.5">
      {icon}
      {children}
    </span>
  );
}

function Feed() {
  return (
    <div className="mx-auto max-w-[468px] @xl:py-6">
      <Post picture="aspect-[4/5]" />
    </div>
  );
}

function Comments() {
  return (
    <div className="mx-auto flex max-w-[500px] flex-col gap-5 px-4 py-6 @xl:py-10">
      <Comment name="maren.clay" tone={1} time="4h" likes="8 likes">
        The light in this one is unreal
      </Comment>
      <Comment time="3h" likes="12 likes">
        Thank you! It was gone two minutes later.
      </Comment>
      <Comment name="tobi.outside" tone={2} time="3h" likes="1 like">
        Which trail is this? Adding it to my list for spring.
      </Comment>
      <Comment time="2h" likes="3 likes" isReply>
        <span className="text-mock-link">@tobi.outside</span> The north ridge,
        go early
      </Comment>
      <Comment name="joana_ferreira" tone={4} time="1h" likes="2 likes">
        Print this please
      </Comment>
    </div>
  );
}

interface CommentProps {
  /** Left out for the visitor. */
  name?: string;
  tone?: number;
  time: string;
  likes: string;
  isReply?: boolean;
  children: ReactNode;
}

function Comment({ name, tone, time, likes, isReply, children }: CommentProps) {
  const { size } = avatars.comment;

  return (
    <div className={`flex gap-3 ${isReply ? 'pl-11' : ''}`}>
      {name ? <Stranger size={size} tone={tone} /> : <Avatar size={size} />}
      <div className="min-w-0 flex-1 text-sm/4.5">
        <p>
          <Name>{name ?? 'yourname'}</Name> {children}
        </p>
        <p className="text-mock-dim mt-2 flex gap-3 text-xs/4">
          <span>{time}</span>
          <span className="font-semibold">{likes}</span>
          <span className="font-semibold">Reply</span>
        </p>
      </div>
      <Heart size={12} aria-hidden className="text-mock-dim mt-2.5" />
    </div>
  );
}

const threads = [
  { name: 'Maren Clay', text: 'Sent a photo', time: '2h', tone: 1 },
  { name: 'Tobi', text: 'You: north ridge!', time: '5h', tone: 2 },
  { name: 'Joana Ferreira', text: 'Liked a message', time: '1d', tone: 4 }
];

function Messages() {
  const { inbox, chatHeader, message } = avatars;

  return (
    <div className="grid @2xl:grid-cols-[19rem_1fr]">
      <div className="border-mock-line pb-2 @2xl:border-r">
        <p className="px-5 pt-5 pb-3 text-xl font-bold">Messages</p>
        <div className="bg-mock-raised flex items-center gap-3 px-5 py-2">
          <Avatar size={inbox.size} />
          <div className="min-w-0 flex-1 text-sm/4.5">
            <Name className="block">Your Name</Name>
            <Name className="text-xs/4">See you there</Name>
            <Meta> · 1m</Meta>
          </div>
          <span className="bg-mock-accent size-2 rounded-full" />
        </div>
        {threads.map(({ name, text, time, tone }) => (
          <div key={name} className="flex items-center gap-3 px-5 py-2">
            <Stranger size={inbox.size} tone={tone} />
            <div className="min-w-0 text-sm/4.5">
              <span className="block">{name}</span>
              <Meta>
                {text} · {time}
              </Meta>
            </div>
          </div>
        ))}
      </div>
      <div className="border-mock-line flex flex-col @max-2xl:border-t">
        <div className="border-mock-line flex items-center gap-3 border-b px-4 py-3.5">
          <Avatar size={chatHeader.size} />
          <div className="min-w-0 flex-1">
            <Name className="block text-base/5">Your Name</Name>
            <Meta>Active now</Meta>
          </div>
          <Phone size={24} aria-hidden className="shrink-0" />
          <Video size={24} aria-hidden className="shrink-0" />
          <Info size={24} aria-hidden className="shrink-0 @max-sm:hidden" />
        </div>
        <div className="flex flex-1 flex-col justify-end gap-2 p-4 pt-10 text-[15px]/5">
          <Meta className="mb-2 text-center">9:38 AM</Meta>
          <p className="bg-mock-accent ml-auto max-w-[70%] rounded-[18px] px-3 py-1.75 text-white">
            Trailhead at nine?
          </p>
          <div className="flex items-end gap-2">
            <Avatar size={message.size} />
            <p className="bg-mock-bubble max-w-[70%] rounded-[18px] px-3 py-1.75">
              See you there
            </p>
          </div>
          <p className="border-mock-line text-mock-dim mt-4 flex items-center gap-3 rounded-full border px-4 py-2.75">
            <Smile size={24} aria-hidden className="text-mock-ink" />
            Message...
          </p>
        </div>
      </div>
    </div>
  );
}

export function InstagramGlance() {
  return <Post picture="aspect-[1.91] rounded-none!" />;
}

export const instagramViews: Array<PreviewView> = [
  { id: 'profile', label: 'Profile', Component: Profile },
  { id: 'feed', label: 'Feed', Component: Feed },
  { id: 'comments', label: 'Comments', Component: Comments },
  { id: 'messages', label: 'Messages', Component: Messages }
];
