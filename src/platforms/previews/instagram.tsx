import {
  Bookmark,
  Clapperboard,
  Ellipsis,
  Grid3x3,
  Heart,
  Images,
  Info,
  MessageCircle,
  Phone,
  Repeat2,
  Smile,
  SquareUser,
  UserPlus,
  Video
} from 'lucide-react';
import type { ReactNode } from 'react';

import { Avatar } from '@/components/avatar';
import { Meta, Name, Picture, Stranger } from '../mock';
import { instagram } from '../specs';
import type { PreviewView } from '../types';

const { avatars } = instagram;

const storyRing =
  'rounded-full bg-[conic-gradient(from_200deg,#fdc83c,#f5503f,#d32c9b,#9b36c9,#fdc83c)]';

function Profile() {
  return (
    <div className="mx-auto max-w-[935px] pt-7.5">
      <div className="mx-auto max-w-[720px] px-5 text-sm/4.5">
        <div className="flex min-h-41 items-center gap-4 @max-xs:flex-col @xl:items-start @xl:gap-7">
          <div className={`${storyRing} -mx-1.75 shrink-0 p-0.75`}>
            <div className="bg-mock-surface rounded-full p-1">
              <Avatar size={avatars.profile.size} />
            </div>
          </div>
          <div className="min-w-0 flex-1 @max-xs:text-center @xl:pt-4">
            <p className="flex h-8 items-center gap-2 text-lg/7.5 font-bold @xl:text-2xl/7.5">
              <span className="truncate">yourname</span>
              <Ellipsis size={16} aria-hidden className="shrink-0" />
            </p>
            <p className="mt-1">Your Name</p>
            <Stats className="mt-3 flex gap-4 @max-xl:hidden" />
            <Bio className="mt-5 @max-xl:hidden" />
          </div>
        </div>
        <Stats className="mt-6 flex justify-between text-center @xl:hidden [&_b]:block" />
        <Bio className="mt-4 @xl:hidden" />
        <div className="mt-6 flex h-11 gap-2 text-center font-semibold [&>span]:grid [&>span]:place-items-center [&>span]:rounded-[12px]">
          <span className="bg-mock-accent flex-1 text-white">Follow</span>
          <span className="bg-mock-fill flex-1">Message</span>
          <span className="bg-mock-fill w-11">
            <UserPlus size={16} aria-hidden />
          </span>
        </div>

        <div className="mt-10 flex gap-3 overflow-hidden py-2 @xl:px-3">
          {['Hiking', 'Sailing', 'Cabin', 'Lisbon', 'Coffee', 'Road trip'].map(
            (label, index) => (
              <div key={label} className="w-21.25 shrink-0 text-center">
                <span className="border-mock-line mx-auto block w-fit rounded-full border-[3px] p-1">
                  <Picture
                    variant={index}
                    className="size-18 w-auto! rounded-full"
                  />
                </span>
                <span className="mt-2 block text-xs/4 font-semibold">
                  {label}
                </span>
              </div>
            )
          )}
        </div>
      </div>
      <div className="text-mock-dim mx-auto mt-5 flex h-12 max-w-[788px] items-center justify-around [&>svg]:mx-5">
        <span className="border-mock-ink text-mock-ink grid h-full place-items-center border-b-2 px-5">
          <Grid3x3 size={24} aria-hidden />
        </span>
        <Clapperboard size={24} aria-hidden />
        <Repeat2 size={24} aria-hidden />
        <SquareUser size={24} aria-hidden />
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
      <span>
        <b className="font-semibold">48</b> posts
      </span>
      <span>
        <b className="font-semibold">612</b> followers
      </span>
      <span>
        <b className="font-semibold">305</b> following
      </span>
    </p>
  );
}

function Bio({ className }: BlockProps) {
  return (
    <div className={`text-sm/4.5 ${className}`}>
      <p>Potter, slow hiker, faster eater</p>
      <p className="mt-1">New work every month</p>
    </div>
  );
}

interface PostProps {
  picture: string;
}

function Post({ picture }: PostProps) {
  return (
    <article className="text-sm/4.5">
      <header className="flex items-center gap-3 py-3.25 pr-2.25 pl-3.25">
        {/* story ring sits outside the 32 px picture */}
        <span className={`${storyRing} -m-1.25 p-0.5`}>
          <span className="bg-mock-surface block rounded-full p-0.75">
            <Avatar size={avatars.post.size} />
          </span>
        </span>
        <p className="min-w-0 truncate">
          <Name>yourname</Name> <span className="text-mock-dim">• 2h</span>
        </p>
        <Ellipsis size={24} aria-hidden className="ml-auto" />
      </header>
      <Picture className={picture} />
      <div className="px-2.75 pt-3.25 pb-4">
        <div className="flex items-center gap-3 font-semibold">
          <Count icon={<Heart size={24} aria-hidden />}>128</Count>
          <Count icon={<MessageCircle size={24} aria-hidden />}>14</Count>
          <Count icon={<Repeat2 size={24} aria-hidden />}>7</Count>
          <Bookmark size={24} aria-hidden className="ml-auto" />
        </div>
        <p className="mt-3 flex items-center gap-1">
          <Stranger size={18} tone={1} />
          <span>
            Liked by <Name>maren.clay</Name> and <Name>others</Name>
          </span>
        </p>
        <p className="mt-2">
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
      <Post picture="aspect-[3/4] rounded-[6px]" />
    </div>
  );
}

function Comments() {
  return (
    <div className="mx-auto flex max-w-[360px] flex-col gap-6 px-4 py-6 @xl:py-10">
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
        <p className="flex items-center gap-1">
          <Name>{name ?? 'yourname'}</Name>
          <span className="text-mock-dim">{time}</span>
        </p>
        <p>{children}</p>
        <p className="text-mock-dim mt-2 flex gap-3 text-xs/4 font-semibold">
          <span>{likes}</span>
          <span>Reply</span>
        </p>
      </div>
      <Heart
        size={16}
        aria-hidden
        className="text-mock-dim shrink-0 self-center"
      />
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
    <div className="grid @2xl:grid-cols-[min(47%,399px)_1fr]">
      <div className="border-mock-line pb-2 @2xl:border-r">
        <p className="px-6 pt-4 pb-2 text-base/5 font-bold">Messages</p>
        <div className="bg-mock-raised flex items-center gap-3 rounded-[12px] px-6 py-2">
          <Avatar size={inbox.size} />
          <div className="min-w-0 flex-1 text-sm/4.5">
            <Name className="mb-1 block">Your Name</Name>
            <Name className="text-xs/4">See you there</Name>
            <Meta> · 1m</Meta>
          </div>
          <span className="bg-mock-accent size-2 rounded-full" />
        </div>
        {threads.map(({ name, text, time, tone }) => (
          <div key={name} className="flex items-center gap-3 px-6 py-2">
            <Stranger size={inbox.size} tone={tone} />
            <div className="min-w-0 text-sm/4.5">
              <span className="mb-1 block">{name}</span>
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
  return <Post picture="aspect-[1.91]" />;
}

export const instagramViews: Array<PreviewView> = [
  { id: 'profile', label: 'Profile', Component: Profile },
  { id: 'feed', label: 'Feed', Component: Feed },
  { id: 'comments', label: 'Comments', Component: Comments },
  { id: 'messages', label: 'Messages', Component: Messages }
];
