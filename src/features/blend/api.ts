import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useCallback } from 'react'

import { PEOPLE, type Person } from '@/features/friends/api'
import { delay } from '@/lib/mock'

export type BlendSource = 'both' | 'you' | 'friend'

export type BlendReel = {
  id: string
  source: BlendSource
  title: string
  art: { bg: string; sun: string }
}

export type Blend = {
  id: string
  friend: Person
  match: number
  newCount: number
  tags: string[]
  reels: BlendReel[]
}

export type BlendCandidate = Person & { interests: string }

type BlendsData = { blends: Blend[]; candidates: BlendCandidate[] }

const r = (id: string, source: BlendSource, bg: string, sun: string, title: string): BlendReel => ({
  id,
  source,
  title,
  art: { bg, sun },
})

const AARAV_BLEND: Blend = {
  id: PEOPLE.aarav.id,
  friend: PEOPLE.aarav,
  match: 82,
  newCount: 6,
  tags: ['Street food', 'Travel', 'Stand-up', 'Coffee'],
  reels: [
    r('b1', 'both', '#3D2C4E', '#E9C46A', 'Night market dumpling tour'),
    r('b2', 'friend', '#264653', '#F4A259', '3 days in Hampi on a budget'),
    r('b3', 'you', '#1F4A3F', '#F28482', 'Pour-over at home, 60 seconds'),
    r('b4', 'both', '#4A2040', '#F7B2BD', 'Open mic: worst first date'),
    r('b5', 'you', '#2F3E46', '#CAD2C5', 'Coastal cycling route'),
    r('b6', 'friend', '#5B3A29', '#9AD1D4', 'Rooftop chai stall'),
    r('b7', 'both', '#23395B', '#F4A259', 'Monsoon trek, Western Ghats'),
    r('b8', 'you', '#3A3A44', '#D4FF3A', 'Latte art, attempt two'),
  ],
}

const INITIAL: BlendsData = {
  blends: [AARAV_BLEND],
  candidates: [
    { ...PEOPLE.aarav, interests: 'Street food, travel' },
    { ...PEOPLE.sana, interests: 'Food, travel, comedy' },
    { ...PEOPLE.meera, interests: 'Dance, design' },
    { ...PEOPLE.dev, interests: 'Tech, fitness' },
  ],
}

const KEY = ['blends'] as const

export function useBlends() {
  const qc = useQueryClient()
  const query = useQuery({
    queryKey: KEY,
    queryFn: async () => {
      await delay()
      return INITIAL
    },
    staleTime: Infinity,
  })

  const startBlend = useCallback(
    (candidate: BlendCandidate) => {
      const blend: Blend = {
        id: candidate.id,
        friend: candidate,
        match: 74,
        newCount: AARAV_BLEND.reels.length,
        tags: candidate.interests.split(', ').map((t) => t[0].toUpperCase() + t.slice(1)),
        reels: AARAV_BLEND.reels.map((reel) => ({ ...reel, id: `${candidate.id}-${reel.id}` })),
      }
      qc.setQueryData<BlendsData>(KEY, (d) => (d ? { ...d, blends: [...d.blends, blend] } : d))
      return blend
    },
    [qc],
  )

  const leaveBlend = useCallback(
    (id: string) =>
      qc.setQueryData<BlendsData>(KEY, (d) =>
        d ? { ...d, blends: d.blends.filter((b) => b.id !== id) } : d,
      ),
    [qc],
  )

  return { ...query, startBlend, leaveBlend }
}

export const SOURCE_BADGE = (
  source: BlendSource,
  me: { initials: string; color: string },
  friend: Person,
) =>
  ({
    both: { initials: '2', color: '#D4FF3A', label: 'You both liked' },
    you: { initials: me.initials, color: me.color, label: 'Your taste' },
    friend: {
      initials: friend.initials,
      color: friend.color,
      label: `${firstName(friend)}’s taste`,
    },
  })[source]

export function firstName(person: Pick<Person, 'name'>) {
  return person.name.split(' ')[0]
}
