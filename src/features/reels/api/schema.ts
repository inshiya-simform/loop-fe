import { z } from 'zod'

export const feedSchema = z.enum(['foryou', 'friends', 'mine'])
export type Feed = z.infer<typeof feedSchema>

export const visibilitySchema = z.enum(['public', 'friends', 'private'])
export type Visibility = z.infer<typeof visibilitySchema>

export const reelSchema = z.object({
  id: z.string(),
  src: z.string(), // HLS manifest (.m3u8), progressive mp4, or a local blob: URL
  poster: z.url().optional(),
  caption: z.string(),
  author: z.object({
    username: z.string(),
    initials: z.string(),
    color: z.string(),
  }),
  likes: z.number().int().nonnegative(),
  visibility: visibilitySchema.default('public'),
  /** Placeholder art (sky + sun) shown behind the video while it loads. */
  art: z.object({ bg: z.string(), sun: z.string() }).default({ bg: '#23395B', sun: '#F4A259' }),
})

export const reelsPageSchema = z.object({
  items: z.array(reelSchema),
  nextCursor: z.string().nullable(),
})

export type Reel = z.infer<typeof reelSchema>
export type ReelsPage = z.infer<typeof reelsPageSchema>

export const FEED_TABS: { id: Feed; label: string }[] = [
  { id: 'foryou', label: 'For you' },
  { id: 'friends', label: 'Friends' },
  { id: 'mine', label: 'My reels' },
]

export function reelBadge(feed: Feed, reel: Reel) {
  if (feed === 'foryou') return 'For you'
  if (feed === 'friends') return 'Friend'
  return { public: 'Public', friends: 'Friends only', private: 'Private' }[reel.visibility]
}
