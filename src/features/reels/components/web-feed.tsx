import { cn } from 'cn'
import { useEffect, useState } from 'react'

import {
  BookmarkIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  HeartIcon,
  SendIcon,
  VolumeIcon,
} from '@/components/icons'
import { Avatar } from '@/components/ui/avatar'
import { UploadFailedCard } from '@/features/upload/components/upload-failed-card'
import { useOnline } from '@/hooks/use-online'
import { formatCount } from '@/lib/mock'

import { reelBadge, type Feed } from '../api/schema'
import { useFeedReels, useFeedTab } from '../hooks/use-feed'
import { reactions, useReactions } from '../reactions-store'
import { FeedTabs } from './feed-tabs'
import { ReelOptionsMenu } from './reel-options'
import { ProgressBar, ReelStage } from './reel-stage'
import { ShareSheet } from './share-sheet'
import { NoFriendReels, NoOwnReels, OfflineBanner, ReelLoadError } from './stage-states'

export function WebFeed() {
  const [feed, setFeed] = useFeedTab()
  // Keyed by tab so switching feeds starts at the first reel.
  return <WebFeedView key={feed} feed={feed} setFeed={setFeed} />
}

function WebFeedView({ feed, setFeed }: { feed: Feed; setFeed: (f: Feed) => void }) {
  const { reels, status, refetch, prefetchFrom } = useFeedReels(feed)
  const { muted, liked, saved } = useReactions()
  const online = useOnline()
  const [index, setIndex] = useState(0)
  const [progressOf, setProgressOf] = useState<{ id?: string; value: number }>({ value: 0 })
  const [shareOpen, setShareOpen] = useState(false)

  const idx = Math.min(index, Math.max(0, reels.length - 1))
  const reel = reels[idx]
  const atStart = idx === 0
  const atEnd = idx >= reels.length - 1

  const progress = reel && progressOf.id === reel.id ? progressOf.value : 0

  useEffect(() => {
    prefetchFrom(idx)
  }, [idx, prefetchFrom])

  // Arrow keys move between reels.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('input, textarea, [role="dialog"], [role="menu"]')) return
      if (e.key === 'ArrowDown' || e.key === 'j') setIndex((i) => Math.min(reels.length - 1, i + 1))
      if (e.key === 'ArrowUp' || e.key === 'k') setIndex((i) => Math.max(0, i - 1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [reels.length])

  const isLiked = reel ? !!liked[reel.id] : false
  const isSaved = reel ? !!saved[reel.id] : false
  const chip =
    'flex size-[52px] items-center justify-center rounded-full border border-chip-border bg-chip text-chip-fg'
  const navBtn =
    'flex size-12 items-center justify-center rounded-full border border-chip-border bg-chip text-chip-fg disabled:cursor-default disabled:opacity-35'

  return (
    <main className="relative flex h-dvh min-h-[560px] items-center justify-center gap-4 overflow-hidden bg-app px-6 py-5 text-app-fg">
      <div
        className={cn(
          'relative aspect-[9/16] h-full max-w-[calc(100%-160px)] overflow-hidden rounded-3xl',
          reel ? 'bg-black' : 'flex flex-col bg-stage',
        )}
      >
        {reel && (
          <ReelStage
            key={reel.id}
            reel={reel}
            active
            mounted
            muted={muted}
            onProgress={(value) => setProgressOf({ id: reel.id, value })}
          />
        )}

        <div
          className={cn(
            'pointer-events-none relative z-10 flex items-center gap-2 p-3.5',
            reel ? 'justify-between' : 'justify-center',
          )}
        >
          <FeedTabs value={feed} onChange={setFeed} size="web" tone={reel ? 'video' : 'stage'} />
          {reel && (
            <button
              type="button"
              onClick={reactions.toggleMute}
              aria-label={muted ? 'Unmute' : 'Mute'}
              className="pointer-events-auto flex size-10 flex-none items-center justify-center rounded-full bg-black/40 text-white"
            >
              <VolumeIcon muted={muted} size={20} />
            </button>
          )}
        </div>

        {!online && <OfflineBanner className="relative z-10 mx-3.5" />}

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
        {status === 'success' && !reel && feed === 'friends' && (
          <NoFriendReels onBack={() => setFeed('foryou')} />
        )}
        {status === 'success' && !reel && feed !== 'friends' && <NoOwnReels />}

        {reel && (
          <>
            <div className="pointer-events-none absolute right-5 bottom-6 left-5 flex flex-col gap-2.5 text-white">
              <div className="flex items-center gap-2.5">
                <Avatar
                  initials={reel.author.initials}
                  color={reel.author.color}
                  size={36}
                  className="border-2 border-white text-sm"
                />
                <span className="text-[15px] font-semibold">@{reel.author.username}</span>
                <span className="rounded-full bg-lime px-2.5 py-1 text-xs font-semibold text-ink">
                  {reelBadge(feed, reel)}
                </span>
              </div>
              <p className="m-0 text-sm leading-[1.45] [text-shadow:0_1px_2px_rgba(0,0,0,0.4)]">
                {reel.caption}
              </p>
            </div>
            <ProgressBar value={progress} className="right-5 bottom-2.5 left-5" />
          </>
        )}
      </div>

      {reel && (
        <div className="relative flex flex-col items-center gap-3.5 self-end pb-3">
          <div className="flex flex-col items-center gap-1">
            <button
              type="button"
              onClick={() => reactions.toggleLike(reel.id)}
              aria-label="Like"
              aria-pressed={isLiked}
              className={chip}
            >
              <HeartIcon
                size={26}
                filled={isLiked}
                className={isLiked ? 'text-heart' : 'text-chip-fg'}
              />
            </button>
            <span className="text-xs font-semibold">
              {formatCount(reel.likes + (isLiked ? 1 : 0))}
            </span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <button
              type="button"
              onClick={() => setShareOpen(true)}
              aria-label="Share"
              className={chip}
            >
              <SendIcon />
            </button>
            <span className="text-xs font-semibold">Share</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <button
              type="button"
              onClick={() => reactions.toggleSave(reel.id)}
              aria-label="Save"
              aria-pressed={isSaved}
              className={chip}
            >
              <BookmarkIcon
                filled={isSaved}
                className={isSaved ? 'text-lime [&_path]:stroke-lime-deep' : ''}
              />
            </button>
            <span className="text-xs font-semibold">{isSaved ? 'Saved' : 'Save'}</span>
          </div>
          <ReelOptionsMenu reel={reel} />
        </div>
      )}

      {reels.length > 1 && (
        <div className="absolute top-1/2 right-6 flex -translate-y-1/2 flex-col gap-2.5">
          <button
            type="button"
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            disabled={atStart}
            aria-label="Previous reel"
            className={navBtn}
          >
            <ChevronUpIcon size={20} />
          </button>
          <button
            type="button"
            onClick={() => setIndex((i) => Math.min(reels.length - 1, i + 1))}
            disabled={atEnd}
            aria-label="Next reel"
            className={navBtn}
          >
            <ChevronDownIcon size={20} />
          </button>
        </div>
      )}

      <UploadFailedCard className="absolute bottom-7 left-1/2 z-20 w-[min(420px,calc(100%-48px))] -translate-x-1/2" />

      <ShareSheet reel={reel ?? null} open={shareOpen} onOpenChange={setShareOpen} variant="web" />
    </main>
  )
}
