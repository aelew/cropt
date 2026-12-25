import { cn } from 'cn';
import {
  BookmarkIcon,
  ChevronRightIcon,
  CircleCheckIcon,
  CircleIcon,
  CirclePlusIcon,
  CornerUpRightIcon,
  CupSodaIcon,
  DiamondIcon,
  GlobeIcon,
  HeartIcon,
  ListIcon,
  MenuIcon,
  MessageCircleIcon,
  NewspaperIcon,
  PhoneIcon,
  PlusIcon,
  RepeatIcon,
  SendIcon,
  ShareIcon,
  TriangleIcon,
  TrophyIcon,
  UtensilsIcon
} from 'lucide-react';
import type { LucideProps } from 'lucide-react';
import type { PropsWithChildren, ReactNode } from 'react';

import { Avatar } from '@/components/avatar';
import {
  DisplayName,
  PreviewText,
  SAMPLE_FIRST_NAME,
  Username
} from '../identity';
import { Picture, Stranger } from '../mock';
import { beli } from '../specs';
import type { PreviewView } from '../types';

const { profile, post, ask, tab, friend } = beli.avatars;

function Ringed({ children }: PropsWithChildren) {
  return (
    <div className="relative w-fit shrink-0">
      {children}
      <span className="absolute inset-0 rounded-full inset-ring inset-ring-[#d3d3d3]" />
    </div>
  );
}

function Screen({ children }: PropsWithChildren) {
  return <div className="mx-auto max-w-[402px]">{children}</div>;
}

function ProfileHeader() {
  return (
    <div className="flex h-11 items-center gap-5 px-5">
      <div className="min-w-0 flex-1 truncate text-[16.5px]/6 font-bold">
        <DisplayName />
      </div>
      <ShareIcon
        strokeWidth={1.75}
        className="size-[22px] shrink-0 text-[#242627]"
      />
      <MenuIcon
        preserveAspectRatio="none"
        className="-mr-1 h-[21px] w-[31px] shrink-0 text-[#242627]"
      />
    </div>
  );
}

const stats = [
  ['134', 'Followers'],
  ['118', 'Following'],
  ['#2316', 'Rank on Beli']
];

// nest the heart in the ring so pixel rounding cannot shift it off center
function CircleHeartIcon(props: LucideProps) {
  return (
    <CircleIcon {...props}>
      <HeartIcon x={6} y={5.75} size={12} className="fill-current" />
    </CircleIcon>
  );
}

const lists = [
  { label: 'Been', count: 218, Icon: CircleCheckIcon },
  { label: 'Want to Try', count: 94, Icon: BookmarkIcon, isFilled: true },
  { label: 'Recs for You', Icon: CircleHeartIcon }
];

function Profile() {
  return (
    <Screen>
      <ProfileHeader />
      <div className="flex flex-col items-center px-4">
        <Ringed>
          <Avatar size={profile.size} />
        </Ringed>
        <div className="mt-3.5 max-w-full truncate text-[15px]/5 font-bold text-[#242627]">
          @<Username />
        </div>
        <p className="text-mock-dim text-[13px]/5">
          Member since <PreviewText label="Member since">May 2024</PreviewText>
        </p>
        <dl className="mt-3 grid w-full max-w-[322px] grid-cols-3 text-center">
          {stats.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-mock-dim text-[13px]/[15px] tracking-[0.3px] whitespace-nowrap">
                {label}
              </dt>
              <dd className="text-[13px]/[15px] font-bold tracking-[0.3px] text-[#242627]">
                <PreviewText label={label}>{value}</PreviewText>
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 flex w-full max-w-[284px] gap-1 text-[13px] tracking-tight text-[#242627] *:flex *:h-[35px] *:items-center *:justify-center *:rounded-lg *:border *:border-[#d3d3d3]">
          <span className="flex-1">Edit profile</span>
          <span className="flex-1">Share profile</span>
          <span className="w-[35px]">
            <TriangleIcon
              preserveAspectRatio="none"
              className="h-1.5 w-2 rotate-180 fill-current"
            />
          </span>
        </div>
      </div>
      <ul className="mt-4">
        {lists.map(({ label, count, Icon, isFilled }) => (
          <li
            key={label}
            className="border-mock-line flex h-[44.5px] items-center border-b pr-3 pl-[22px] text-[15px] font-bold last:border-b-0"
          >
            <span className="mr-5 grid size-[23px] place-items-center">
              <Icon
                strokeWidth={1.3}
                className={cn(
                  '-m-px size-[25px]',
                  isFilled && 'fill-current',
                  Icon === BookmarkIcon && '-m-1 size-7'
                )}
              />
            </span>
            <span className="flex-1">{label}</span>
            {count !== undefined && (
              <PreviewText label={label}>{String(count)}</PreviewText>
            )}
            <ChevronRightIcon
              strokeWidth={1.75}
              className="size-6 text-[#b5b5b5]"
            />
          </li>
        ))}
      </ul>
      <TabBar />
    </Screen>
  );
}

const tabs = [
  { label: 'Feed', Icon: NewspaperIcon },
  { label: 'Your Lists', Icon: ListIcon },
  { label: 'Search', Icon: PlusIcon },
  { label: 'Leaderboard', Icon: TrophyIcon }
];

function TabBar() {
  return (
    <div className="border-mock-line grid grid-cols-5 border-t pt-2.5 pb-3 text-center text-[10px]/3.5">
      {tabs.map(({ label, Icon }) => (
        <div key={label} className="flex flex-col items-center gap-0.5">
          <span
            className={cn(
              'grid size-[30px] place-items-center text-[#242627]',
              label === 'Search' && 'bg-mock-accent rounded-full text-white'
            )}
          >
            <Icon
              strokeWidth={0.83}
              // list dots are strokes too, so keep them visible
              className="size-7 [&>[d$='h.01']]:stroke-[2.2]"
            />
          </span>
          <span className="text-[#424242]">{label}</span>
        </div>
      ))}
      <div className="flex flex-col items-center gap-0.5 font-semibold">
        <span className="rounded-full ring-1 ring-black">
          <Ringed>
            <Avatar size={tab.size} />
          </Ringed>
        </span>
        Profile
      </div>
    </div>
  );
}

interface EntryProps {
  avatar: ReactNode;
  name: ReactNode;
  action: 'ranked' | 'bookmarked';
  place: string;
  area: string;
  score?: string;
  time: string;
  isCafe?: boolean;
  children?: ReactNode;
}

function Entry({
  avatar,
  name,
  action,
  place,
  area,
  score,
  time,
  isCafe,
  children
}: EntryProps) {
  return (
    <article className="border-mock-line/50 border-b pt-3 pb-1.5 last:border-b-0 last:pb-4">
      <div className="flex items-start px-5">
        <Ringed>{avatar}</Ringed>
        <div className="mt-1 mr-3 ml-[22px] min-w-0 flex-1 @max-sm:ml-4">
          <p className="text-base/5 wrap-anywhere">
            <span className="font-bold">
              <PreviewText label="Name">{name}</PreviewText>
            </span>{' '}
            {action}{' '}
            <span className="font-bold">
              <PreviewText label="Restaurant">{place}</PreviewText>
            </span>
          </p>
          <p className="text-mock-dim mt-0.5 flex items-center gap-1 text-[13px]/5">
            {isCafe ? (
              // cup is narrower than its box, so pull in the empty sides
              <CupSodaIcon className="-mx-[1.5px] size-3.5 shrink-0" />
            ) : (
              <UtensilsIcon strokeWidth={2.5} className="size-3 shrink-0" />
            )}
            <span className="truncate">
              • <PreviewText label="Area">{area}</PreviewText>
            </span>
          </p>
          {score && (
            <p className="text-mock-dim flex items-center gap-1.5 text-[13px]/5">
              <RepeatIcon strokeWidth={2.5} className="size-3 shrink-0" />
              <PreviewText label="Visits">1</PreviewText> visit
            </p>
          )}
        </div>
        {score && (
          <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-full text-sm font-bold tracking-[0.3px] text-[#2d9360] inset-ring-[1.5px] inset-ring-[#d3d3d3]">
            <PreviewText label="Rating">{score}</PreviewText>
          </span>
        )}
      </div>
      {children}
      <div
        className={cn(
          'flex items-center gap-[9px] px-[23px] text-[#242627] *:size-[25px]',
          children ? 'mt-3' : 'mt-4'
        )}
      >
        <HeartIcon strokeWidth={1.3} />
        <MessageCircleIcon strokeWidth={1.3} />
        <SendIcon strokeWidth={1.3} />
        <CirclePlusIcon strokeWidth={1.3} className="ml-auto" />
        <BookmarkIcon strokeWidth={1.15} className="size-7!" />
      </div>
      <p className="text-mock-dim mt-1.5 px-6 text-[11px]/5">{time}</p>
    </article>
  );
}

function RankedEntry() {
  return (
    <Entry
      avatar={<Avatar size={post.size} />}
      name={<DisplayName sample={SAMPLE_FIRST_NAME} />}
      action="ranked"
      place="Tadaima"
      area="San Francisco, CA"
      score="9.1"
      isCafe
      time="3 hours ago"
    >
      <div className="mt-3 grid max-w-[366px] grid-cols-2 gap-2 px-6 *:aspect-square *:rounded-lg">
        <Picture variant={7} />
        <Picture variant={8} />
      </div>
      <div className="px-6 pt-3.5">
        <p className="text-[15px]/[18px]">
          <span className="font-bold">Notes:</span>{' '}
          <PreviewText label="Notes">matcha was worth the wait</PreviewText>
        </p>
      </div>
    </Entry>
  );
}

function Feed() {
  return (
    <Screen>
      <h3 className="px-[22px] pt-5 text-[13px]/4 font-semibold text-[#424242] uppercase">
        Your feed
      </h3>
      <div className="flex items-center gap-3 px-[22px] pt-3.5 pb-2.5">
        <Ringed>
          <Avatar size={ask.size} />
        </Ringed>
        <div className="bg-mock-fill text-mock-dim h-10 min-w-0 flex-1 truncate rounded-full px-4 text-[15px]/10">
          Ask your friends for recs
        </div>
      </div>
      <Entry
        avatar={<Stranger size={post.size} tone={2} />}
        name="Mira"
        action="bookmarked"
        place="Saltgrass Noodle Bar"
        area="Outer Sunset, San Francisco, CA"
        time="42 minutes ago"
      />
      <RankedEntry />
    </Screen>
  );
}

function MapBackdrop() {
  return (
    <svg
      viewBox="0 0 402 130"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      className="absolute inset-0 size-full"
    >
      <rect width="402" height="130" fill="#fbf9f5" />
      <path
        d="M0 34h84l8 34-40 20H0zM282 0h84l10 34-38 26-52-18zM110 92l44-10 12 48h-60z"
        fill="#e3f0d3"
      />
      <path
        d="M0 22h402M0 72l150-8 120 22 132-14M0 108h180l90-14 132 20M44 0v130M130 0l10 130M190 0l-34 130M250 0l24 130M330 0l-20 130M384 0v130"
        fill="none"
        stroke="#ebe8e3"
        strokeWidth="2"
      />
      <path d="M84 0l14 130" stroke="#d6d8dc" strokeWidth="6" />
    </svg>
  );
}

function DirectionsIcon() {
  return (
    <span className="relative grid size-[21px] place-items-center">
      <DiamondIcon className="absolute inset-0 size-full fill-current" />
      <CornerUpRightIcon
        strokeWidth={3}
        className="relative size-2.5 text-white"
      />
    </span>
  );
}

const links = [
  {
    label: 'Website',
    icon: <GlobeIcon strokeWidth={1.6} className="size-[19px]" />
  },
  {
    label: 'Call',
    icon: <PhoneIcon strokeWidth={1} className="size-[18px] fill-current" />
  },
  { label: 'Directions', icon: <DirectionsIcon /> }
];

const scores = [
  {
    title: 'Rec Score',
    text: (
      <>
        How much we think
        <br />
        <b>you</b> will like it
      </>
    ),
    score: '8.9',
    count: 312
  },
  {
    title: 'Friend Score',
    text: (
      <>
        What your
        <br />
        <b>friends</b> think
      </>
    ),
    score: '9.2',
    count: 5
  },
  {
    title: 'Average Score',
    text: (
      <>
        What everyone
        <br />
        thinks
      </>
    ),
    score: '8.8',
    count: 312
  }
];

function Restaurant() {
  return (
    <Screen>
      <div className="relative flex h-[130px] flex-col justify-end px-5 pb-3.5">
        <MapBackdrop />
        <h3 className="relative font-['Mock_Playfair_Display',Georgia,serif] text-[39px]/10 font-extrabold text-[#242627]">
          <PreviewText label="Restaurant">Tadaima</PreviewText>
        </h3>
        <div className="text-mock-accent relative mt-2 flex justify-end gap-4">
          <CirclePlusIcon strokeWidth={1.75} className="size-8" />
          <BookmarkIcon className="-mr-1.5 size-8 fill-current" />
        </div>
      </div>
      <div className="px-3.5 pt-3.5">
        <div className="flex gap-2 overflow-hidden text-[11px]/6 font-medium whitespace-nowrap *:flex *:shrink-0 *:items-center *:gap-1.5 *:rounded-[4px] *:bg-[#eef0f2] *:px-1.5">
          <span>
            <ListIcon strokeWidth={2.75} className="size-4" />
            <PreviewText label="List name">Top SF Matcha</PreviewText>
          </span>
        </div>
        <p className="text-mock-accent mt-1.5 overflow-hidden text-[15px]/5 font-bold whitespace-nowrap">
          <PreviewText label="Tags">
            Quick Bite · Afternoon Tea · Coffee · Takeout
          </PreviewText>
        </p>
        <p className="text-[15px]/5 text-[#242627]">
          <PreviewText label="Cuisine">$$ | Japanese, Matcha, Cafe</PreviewText>
        </p>
        <p className="text-mock-dim truncate text-[15px]/6">
          <PreviewText label="Location">
            Mission District, San Francisco, CA • 2 mi
          </PreviewText>
        </p>
        <div className="mt-0.5 flex h-6 items-center text-[15px] text-[#424242]">
          <div className="mr-1.5 flex -space-x-2 *:rounded-full *:outline *:-outline-offset-1 *:outline-[#d3d3d3]">
            {[2, 3].map((tone) => (
              <span key={tone}>
                <Stranger size={friend.size} tone={tone} />
              </span>
            ))}
            <span className="relative">
              <Avatar size={friend.size} />
            </span>
          </div>
          <span>
            <PreviewText label="Friends">6</PreviewText> friends want to try
          </span>
        </div>
        <div className="text-mock-accent mt-2.5 flex gap-2 text-[13px] @max-sm:gap-1.5">
          {links.map(({ label, icon }) => (
            <span
              key={label}
              className="border-mock-accent flex h-8 items-center gap-1.5 rounded-full border px-2.5"
            >
              {icon}
              {label}
            </span>
          ))}
        </div>
        <div className="mt-4 flex justify-between text-base/6 font-bold">
          <span>Scores</span>
          <span className="text-mock-accent">See all scores</span>
        </div>
      </div>
      <div className="flex gap-7 overflow-hidden pt-2 pb-5 pl-[17px]">
        {scores.map(({ title, text, score, count }) => (
          <div key={title} className="flex shrink-0 gap-2.5">
            <span className="relative grid size-[50px] shrink-0 place-items-center rounded-full text-[17px] font-semibold text-[#2d9360] inset-ring-[1.5px] inset-ring-[#d3d3d3]">
              <PreviewText label={title}>{score}</PreviewText>
              <span className="bg-mock-accent absolute -right-[5px] -bottom-px grid size-5 place-items-center rounded-full text-[8px] font-semibold text-white">
                <PreviewText label={`${title} count`}>
                  {String(count)}
                </PreviewText>
              </span>
            </span>
            <div className="text-[10px]/3 whitespace-nowrap">
              <p className="mb-0.5 text-[13px]/4 font-bold">{title}</p>
              {text}
            </div>
          </div>
        ))}
      </div>
    </Screen>
  );
}

export function BeliGlance() {
  return <RankedEntry />;
}

export const beliViews: Array<PreviewView> = [
  { id: 'profile', label: 'Profile', Component: Profile },
  { id: 'feed', label: 'Feed', Component: Feed },
  { id: 'restaurant', label: 'Restaurant', Component: Restaurant }
];
