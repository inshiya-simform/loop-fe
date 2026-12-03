import { cn } from 'cn'
import { useEffect, useRef, useState } from 'react'

import { MobileScreen } from '@/components/layout/app-shell'
import { MobileNav } from '@/components/layout/mobile-nav'
import { BookmarkIcon, HeartIcon, MoreIcon, SendIcon, VolumeIcon } from '@/components/icons'
import { Avatar } from '@/components/ui/avatar'
import { UploadFailedCard } from '@/features/upload/components/upload-failed-card'
import { useOnline } from '@/hooks/use-online'
import { formatCount } from '@/lib/mock'

import { reelBadge, type Feed, type Reel } from '../api/schema'
import { useFeedReels, useFeedTab } from '../hooks/use-feed'
import { reactions, useReactions } from '../reactions-store'
import { FeedTabs } from './feed-tabs'
import { ReelOptionsSheet } from './reel-options'
import { ProgressBar, ReelStage } from './reel-stage'
import { ShareSheet } from './share-sheet'
import { NoFriendReels, NoOwnReels, OfflineBanner, ReelLoadError } from './stage-states'

export function MobileFeed() {
  const [feed, setFeed] = useFeedTab()
  // Keyed by tab so switching feeds starts at the top with fresh state.
  return <MobileFeedView key={feed} feed={feed} setFeed={setFeed} />
}

function MobileFeedView({ feed, setFeed }: { feed: Feed; setFeed: (f: Feed) => void }) {
  const { reels, status, refetch, prefetchFrom } = useFeedReels(feed)
  const { muted } = useReactions()
  const online = useOnline()
  const [activeIndex, setActiveIndex] = useState(0)
  const [sheet, setSheet] = useState<'share' | 'options' | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const activeReel = reels[activeIndex] ?? null

  // Track which reel is mostly in view.
  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting)
            setActiveIndex(Number((entry.target as HTMLElement).dataset.index))
        }
      },
      { root: container, threshold: 0.6 },
    )
    container.querySelectorAll('[data-index]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [reels.length])

  useEffect(() => prefetchFrom(activeIndex), [activeIndex, prefetchFrom])

  const empty = status === 'success' && reels.length === 0
  const onStage = empty || status !== 'success'

  return (
    <MobileScreen className="bg-app text-white">
      <div
        className={cn(
          'relative flex flex-1 flex-col overflow-hidden rounded-b-3xl',
          onStage ? 'bg-stage text-app-fg' : 'bg-black',
        )}
      >
        {status === 'success' && !empty && (
          <div
            ref={containerRef}
            className="absolute inset-0 no-scrollbar snap-y snap-mandatory overflow-y-scroll"
          >
            {reels.map((reel, index) => (
              <section
                key={reel.id}
                data-index={index}
                className="relative h-full snap-start snap-always overflow-hidden"
              >
                <MobileReel
                  reel={reel}
                  feed={feed}
                  active={index === activeIndex}
                  mounted={Math.abs(index - activeIndex) <= 1}
                  muted={muted}
                  onShare={() => setSheet('share')}
                  onOptions={() => setSheet('options')}
                />
              </section>
            ))}
          </div>
        )}

        {/* Top bar: feed tabs and mute. */}
        <div
          className={cn(
            'pointer-events-none relative z-10 flex items-center px-4 pt-5',
            onStage ? 'justify-center' : 'justify-between',
          )}
        >
          {!onStage && <div className="w-11" />}
          <FeedTabs value={feed} onChange={setFeed} tone={onStage ? 'stage' : 'video'} />
          {!onStage && (
            <button
              type="button"
              onClick={reactions.toggleMute}
              aria-label={muted ? 'Unmute' : 'Mute'}
              className="pointer-events-auto flex size-11 items-center justify-center rounded-full bg-black/35 text-white"
            >
              <VolumeIcon muted={muted} size={20} />
            </button>
          )}
        </div>

        {!online && <OfflineBanner className="relative z-10 mx-4 mt-3" />}

        {status === 'pending' && (
          <div className="flex flex-1 items-center justify-center" aria-label="Loading reels">
            <span className="size-8 animate-spin rounded-full border-[3px] border-border-soft border-t-app-fg" />
          </div>
        )}
        {status === 'error' && (
          <ReelLoadError
            title="Reels didn’t load"
            body="Check your connection and try again."
            onRetry={() => void refetch()}
          />
        )}
        {empty && feed === 'friends' && <NoFriendReels onBack={() => setFeed('foryou')} />}
        {empty && feed !== 'friends' && <NoOwnReels />}

        <UploadFailedCard className="absolute inset-x-3 bottom-4 z-20" />
      </div>

      <MobileNav variant="stage" />

      <ShareSheet
        reel={activeReel}
        open={sheet === 'share'}
        onOpenChange={(o) => setSheet(o ? 'share' : null)}
        variant="mobile"
      />
      <ReelOptionsSheet
        reel={activeReel}
        open={sheet === 'options'}
        onOpenChange={(o) => setSheet(o ? 'options' : null)}
      />
    </MobileScreen>
  )
}

function MobileReel({
  reel,
  feed,
  active,
  mounted,
  muted,
  onShare,
  onOptions,
}: {
  reel: Reel
  feed: Feed
  active: boolean
  mounted: boolean
  muted: boolean
  onShare: () => void
  onOptions: () => void
}) {
  const { liked, saved } = useReactions()
  const [progress, setProgress] = useState(0)
  const isLiked = !!liked[reel.id]
  const isSaved = !!saved[reel.id]
  const action = 'flex size-12 items-center justify-center rounded-full bg-black/30 text-white'

  return (
    <>
      <ReelStage
        reel={reel}
        active={active}
        mounted={mounted}
        muted={muted}
        onProgress={setProgress}
      />

      <div className="absolute right-2.5 bottom-7 flex flex-col items-center gap-3.5 text-white">
        <div className="flex flex-col items-center gap-0.5">
          <button
            type="button"
            onClick={() => reactions.toggleLike(reel.id)}
            aria-label="Like"
            aria-pressed={isLiked}
            className={action}
          >
            <HeartIcon
              size={26}
              filled={isLiked}
              className={isLiked ? 'text-heart' : 'text-white'}
            />
          </button>
          <span className="text-xs font-semibold">
            {formatCount(reel.likes + (isLiked ? 1 : 0))}
          </span>
        </div>
        <div className="flex flex-col items-center gap-0.5">
          <button type="button" onClick={onShare} aria-label="Share" className={action}>
            <SendIcon />
          </button>
          <span className="text-xs font-semibold">Share</span>
        </div>
        <div className="flex flex-col items-center gap-0.5">
          <button
            type="button"
            onClick={() => reactions.toggleSave(reel.id)}
            aria-label="Save"
            aria-pressed={isSaved}
            className={action}
          >
            <BookmarkIcon filled={isSaved} className={isSaved ? 'text-lime' : 'text-white'} />
          </button>
          <span className="text-xs font-semibold">{isSaved ? 'Saved' : 'Save'}</span>
        </div>
        <button type="button" onClick={onOptions} aria-label="More options" className={action}>
          <MoreIcon size={22} />
        </button>
      </div>

      <div className="pointer-events-none absolute right-[84px] bottom-7 left-4 flex flex-col gap-2.5 text-white">
        <div className="flex items-center gap-2.5">
          <Avatar
            initials={reel.author.initials}
            color={reel.author.color}
            size={36}
            className="border-2 border-white text-sm"
          />
          <span className="text-[15px] font-semibold">@{reel.author.username}</span>
          <span className="rounded-full bg-lime px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-ink">
            {reelBadge(feed, reel)}
          </span>
        </div>
        <p className="m-0 text-sm leading-[1.45] [text-shadow:0_1px_2px_rgba(0,0,0,0.4)]">
          {reel.caption}
        </p>
      </div>

      <ProgressBar value={progress} className="right-4 bottom-3 left-4" />
    </>
  )
}
