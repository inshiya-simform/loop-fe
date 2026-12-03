import { useInfiniteQuery } from '@tanstack/react-query'

import { getReels } from '../api/get-reels'
import type { Feed } from '../api/schema'

export const reelsKey = (feed: Feed) => ['reels', feed] as const

export function useReels(feed: Feed) {
  return useInfiniteQuery({
    queryKey: reelsKey(feed),
    queryFn: ({ pageParam, signal }) => getReels(feed, pageParam, signal),
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
  })
}
