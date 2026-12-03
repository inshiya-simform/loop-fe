import { useCallback, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'

import { useAuth } from '@/features/auth/auth-context'

import { feedSchema, type Feed, type Reel } from '../api/schema'
import { reactions, useReactions } from '../reactions-store'
import { useReels } from './use-reels'

/** Current feed tab, kept in the URL (?tab=friends). */
export function useFeedTab() {
  const [params, setParams] = useSearchParams()
  const parsed = feedSchema.safeParse(params.get('tab'))
  const feed: Feed = parsed.success ? parsed.data : 'foryou'
  const setFeed = useCallback(
    (next: Feed) =>
      setParams(
        (p) => {
          if (next === 'foryou') p.delete('tab')
          else p.set('tab', next)
          return p
        },
        { replace: true },
      ),
    [setParams],
  )
  return [feed, setFeed] as const
}

/** Reels for a feed with hidden authors removed and "My reels" shown as the signed-in user. */
export function useFeedReels(feed: Feed) {
  const query = useReels(feed)
  const { user } = useAuth()
  const { hiddenAuthors } = useReactions()

  const reels = useMemo<Reel[]>(() => {
    const all = query.data?.pages.flatMap((p) => p.items) ?? []
    return all
      .filter((r) => !hiddenAuthors[r.author.username])
      .map((r) =>
        feed === 'mine'
          ? {
              ...r,
              author: { username: user.username, initials: user.initials, color: user.color },
            }
          : r,
      )
  }, [query.data, hiddenAuthors, feed, user])

  const { hasNextPage, isFetchingNextPage, fetchNextPage } = query
  const prefetchFrom = useCallback(
    (index: number) => {
      if (hasNextPage && !isFetchingNextPage && index >= reels.length - 2) void fetchNextPage()
    },
    [hasNextPage, isFetchingNextPage, fetchNextPage, reels.length],
  )

  return { ...query, reels, prefetchFrom }
}

/** Single tap does nothing; two taps within 300ms like the reel and show the heart burst. */
export function useDoubleTapLike(reelId: string | undefined) {
  const last = useRef(0)
  const timer = useRef<number | undefined>(undefined)
  const [burst, setBurst] = useState(0)

  const onTap = useCallback(() => {
    if (!reelId) return
    const now = Date.now()
    if (now - last.current < 300) {
      reactions.like(reelId)
      setBurst((b) => b + 1)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setBurst(0), 800)
      last.current = 0
    } else {
      last.current = now
    }
  }, [reelId])

  return { onTap, burst }
}
