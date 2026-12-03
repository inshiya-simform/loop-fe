import { delay } from '@/lib/mock'

import type { Feed, Reel, ReelsPage } from './schema'

// Public HLS test streams, used until a real API is configured.
const STREAMS = [
  'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
  'https://devstreaming-cdn.apple.com/videos/streaming/examples/img_bipbop_adv_example_fmp4/master.m3u8',
  'https://test-streams.mux.dev/test_001/stream.m3u8',
]

type Seed = Omit<Reel, 'id' | 'src'>

const FOR_YOU: Seed[] = [
  {
    author: { username: 'mira.moves', initials: 'MM', color: '#FFD7C2' },
    caption: 'Sunrise run along the coast. Day 12 of 30. #morning #run',
    likes: 12400,
    visibility: 'public',
    art: { bg: '#23395B', sun: '#F4A259' },
  },
  {
    author: { username: 'laughlab', initials: 'LL', color: '#E5D9FF' },
    caption: 'Open mic night: worst first date stories. #standup',
    likes: 8900,
    visibility: 'public',
    art: { bg: '#4A2040', sun: '#F7B2BD' },
  },
  {
    author: { username: 'trailtales', initials: 'TT', color: '#D9F5E3' },
    caption: 'Monsoon trek through the Western Ghats. #travel',
    likes: 21300,
    visibility: 'public',
    art: { bg: '#264653', sun: '#E9C46A' },
  },
]

const FRIENDS: Seed[] = [
  {
    author: { username: 'aarav.k', initials: 'AK', color: '#CFE3FF' },
    caption: 'Street food crawl, part two. The dumplings won. #food',
    likes: 318,
    visibility: 'friends',
    art: { bg: '#3D2C4E', sun: '#E9C46A' },
  },
  {
    author: { username: 'sana.n', initials: 'SN', color: '#FFD7C2' },
    caption: 'Rooftop chai, golden hour. #evening',
    likes: 142,
    visibility: 'friends',
    art: { bg: '#5B3A29', sun: '#9AD1D4' },
  },
]

const MINE: Seed[] = [
  {
    author: { username: 'inshiya', initials: 'IR', color: '#E5D9FF' },
    caption: 'First try at latte art. Be kind. #coffee',
    likes: 86,
    visibility: 'friends',
    art: { bg: '#1F4A3F', sun: '#F28482' },
  },
  {
    author: { username: 'inshiya', initials: 'IR', color: '#E5D9FF' },
    caption: 'Coastal cycling route, 18 km. #weekend',
    likes: 310,
    visibility: 'public',
    art: { bg: '#2F3E46', sun: '#CAD2C5' },
  },
]

const SOURCES: Record<Feed, { seeds: Seed[]; total: number }> = {
  foryou: { seeds: FOR_YOU, total: 30 },
  friends: { seeds: FRIENDS, total: FRIENDS.length },
  mine: { seeds: MINE, total: MINE.length },
}

const PAGE_SIZE = 5

export async function getMockReels(feed: Feed, cursor: string | null): Promise<ReelsPage> {
  await delay(300)
  const { seeds, total } = SOURCES[feed]
  const start = cursor ? Number(cursor) : 0
  const items = Array.from({ length: Math.min(PAGE_SIZE, total - start) }, (_, i) => {
    const n = start + i
    return { ...seeds[n % seeds.length], id: `${feed}-${n}`, src: STREAMS[n % STREAMS.length] }
  })
  const next = start + PAGE_SIZE
  return { items, nextCursor: next < total ? String(next) : null }
}
