import { env } from '@/config/env'
import { http } from '@/lib/http'

import { getMockReels } from './mock'
import { reelsPageSchema, type Feed, type ReelsPage } from './schema'

export async function getReels(
  feed: Feed,
  cursor: string | null,
  signal?: AbortSignal,
): Promise<ReelsPage> {
  if (!env.VITE_API_URL) return getMockReels(feed, cursor)

  const { data } = await http.get('/reels', { params: { feed, cursor }, signal })
  return reelsPageSchema.parse(data)
}
