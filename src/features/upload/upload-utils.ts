import type { Visibility } from '@/features/reels/api/schema'

import type { Clip } from './upload-context'

export const MAX_SECONDS = 60
export const MAX_BYTES = 200 * 1024 * 1024
export const CAPTION_MAX = 2200
export const ACCEPT = 'video/mp4,video/quicktime,.mp4,.mov'

export function isTooLong(clip: Clip) {
  return clip.duration > MAX_SECONDS + 0.5 || clip.file.size > MAX_BYTES
}

export function formatDuration(seconds: number) {
  if (!Number.isFinite(seconds)) return '–:––'
  const s = Math.round(seconds)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

export const VISIBILITY_OPTIONS: { id: Visibility; title: string; desc: string }[] = [
  { id: 'public', title: 'Public', desc: 'Anyone on Loop, and in For you' },
  { id: 'friends', title: 'Friends', desc: 'Only people you’ve accepted' },
  { id: 'private', title: 'Private', desc: 'Only you, in My reels' },
]

export const HASHTAG_SUGGESTIONS = ['#morning', '#cafe', '#homemade']
