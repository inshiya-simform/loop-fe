import { useQuery } from '@tanstack/react-query'

import type { Visibility } from '@/features/reels/api/schema'
import { delay } from '@/lib/mock'

export type GridReel = {
  id: string
  art: { bg: string; sun: string }
  views: string
  visibility: Visibility
}

export type ProfileData = {
  bio: string
  stats: { reels: number; friends: number; likes: string }
  mine: GridReel[]
  saved: GridReel[]
}

const g = (
  id: string,
  bg: string,
  sun: string,
  views: string,
  visibility: Visibility = 'public',
): GridReel => ({
  id,
  art: { bg, sun },
  views,
  visibility,
})

const PROFILE: ProfileData = {
  bio: 'Coffee, coastlines and 30-second recipes.',
  stats: { reels: 24, friends: 138, likes: '3.1k' },
  mine: [
    g('m1', '#1F4A3F', '#F28482', '86', 'friends'),
    g('m2', '#23395B', '#F4A259', '1.2k'),
    g('m3', '#3D2C4E', '#E9C46A', '640'),
    g('m4', '#264653', '#E9C46A', '12', 'private'),
    g('m5', '#4A2040', '#F7B2BD', '2.4k'),
    g('m6', '#2F3E46', '#CAD2C5', '310', 'friends'),
    g('m7', '#5B3A29', '#9AD1D4', '98'),
    g('m8', '#3A3A44', '#D4FF3A', '5.0k'),
    g('m9', '#23395B', '#F28482', '44', 'private'),
    g('m10', '#1F4A3F', '#E9C46A', '720'),
    g('m11', '#4A2040', '#CAD2C5', '1.8k'),
    g('m12', '#264653', '#F7B2BD', '205', 'friends'),
  ],
  saved: [
    g('s1', '#3D2C4E', '#9AD1D4', '18k'),
    g('s2', '#2F3E46', '#F4A259', '7.1k'),
    g('s3', '#4A2040', '#E9C46A', '920'),
    g('s4', '#264653', '#F7B2BD', '33k'),
    g('s5', '#1F4A3F', '#CAD2C5', '2.2k'),
    g('s6', '#5B3A29', '#D4FF3A', '410'),
  ],
}

export const profileKey = ['profile'] as const

export function useProfile() {
  return useQuery({
    queryKey: profileKey,
    queryFn: async () => {
      await delay()
      return PROFILE
    },
    staleTime: Infinity,
  })
}
