import { Link } from 'react-router'

import { OfflineIcon, RetryIcon, SearchIcon, VideoOffIcon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { paths } from '@/config/paths'

/** Empty "Friends" feed (design: Empty). */
export function NoFriendReels({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-5 px-10 text-center text-app-fg">
      <svg width="148" height="120" viewBox="0 0 148 120" fill="none" aria-hidden="true">
        <rect
          x="20"
          y="16"
          width="56"
          height="92"
          rx="12"
          fill="#24242B"
          transform="rotate(-8 48 62)"
        />
        <rect
          x="72"
          y="16"
          width="56"
          height="92"
          rx="12"
          fill="#24242B"
          transform="rotate(8 100 62)"
        />
        <circle cx="52" cy="54" r="14" fill="#E5D9FF" />
        <circle
          cx="96"
          cy="54"
          r="14"
          fill="#CFE3FF"
          fillOpacity="0.35"
          stroke="#CFE3FF"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <circle cx="74" cy="92" r="16" fill="#D4FF3A" />
        <path d="M74 85v14M67 92h14" stroke="#111114" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <div className="flex flex-col gap-2">
        <h1 className="m-0 font-display text-2xl font-bold tracking-[-0.5px]">
          No friend reels yet
        </h1>
        <p className="m-0 text-[15px] leading-normal text-stage-muted">
          Add friends to see what they post. Their reels show up here first.
        </p>
      </div>
      <Button asChild variant="lime" size="lg">
        <Link to={paths.friends}>
          <SearchIcon size={18} strokeWidth={2.4} />
          Find friends
        </Link>
      </Button>
      <button
        type="button"
        onClick={onBack}
        className="text-sm font-semibold text-app-fg underline"
      >
        Back to For you
      </button>
    </div>
  )
}

/** Empty "My reels" feed. */
export function NoOwnReels() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-[18px] px-10 text-center text-app-fg">
      <div className="flex h-[132px] w-24 items-center justify-center rounded-[18px] border-2 border-dashed border-border-strong">
        <span className="flex size-12 items-center justify-center rounded-full bg-lime text-ink">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </div>
      <div className="flex flex-col gap-2">
        <h1 className="m-0 font-display text-[22px] font-bold">Post your first reel</h1>
        <p className="m-0 text-[15px] leading-normal text-stage-muted">
          Anything up to 60 seconds. You choose who gets to watch.
        </p>
      </div>
      <Button asChild size="lg">
        <Link to={paths.upload}>Create a reel</Link>
      </Button>
    </div>
  )
}

/** "This reel didn't load" (design: Error). */
export function ReelLoadError({
  title = 'This reel didn’t load',
  body = 'Check your connection and try again. Swipe up to skip.',
  onRetry,
}: {
  title?: string
  body?: string
  onRetry: () => void
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-[18px] px-10 text-center text-app-fg">
      <span className="flex size-20 items-center justify-center rounded-full bg-stage-2">
        <VideoOffIcon size={34} />
      </span>
      <div className="flex flex-col gap-2">
        <h1 className="m-0 font-display text-2xl font-bold tracking-[-0.5px]">{title}</h1>
        <p className="m-0 text-[15px] leading-normal text-stage-muted">{body}</p>
      </div>
      <Button size="lg" onClick={onRetry}>
        <RetryIcon size={18} />
        Try again
      </Button>
    </div>
  )
}

export function OfflineBanner({ className = '' }: { className?: string }) {
  return (
    <div
      role="status"
      className={`flex items-center gap-2.5 rounded-2xl bg-warn px-3.5 py-3 text-sm text-ink ${className}`}
    >
      <OfflineIcon size={20} />
      <span className="flex-1">
        <strong className="font-semibold">You’re offline.</strong> Showing saved reels.
      </span>
    </div>
  )
}
