import { useSyncExternalStore } from 'react'

/**
 * Client-side reel state shared by the mobile and web feeds:
 * likes, saves and the global mute toggle.
 */
export type Interest = 'more' | 'less'

type State = {
  liked: Record<string, boolean>
  saved: Record<string, boolean>
  interest: Record<string, Interest | undefined>
  hiddenAuthors: Record<string, boolean>
  muted: boolean
}

let state: State = { liked: {}, saved: {}, interest: {}, hiddenAuthors: {}, muted: true }
const listeners = new Set<() => void>()

function set(next: Partial<State>) {
  state = { ...state, ...next }
  listeners.forEach((l) => l())
}

function subscribe(l: () => void) {
  listeners.add(l)
  return () => listeners.delete(l)
}

export const reactions = {
  toggleLike: (id: string) => set({ liked: { ...state.liked, [id]: !state.liked[id] } }),
  like: (id: string) => set({ liked: { ...state.liked, [id]: true } }),
  toggleSave: (id: string) => set({ saved: { ...state.saved, [id]: !state.saved[id] } }),
  toggleMute: () => set({ muted: !state.muted }),
  setInterest: (id: string, value: Interest | undefined) =>
    set({ interest: { ...state.interest, [id]: value } }),
  setAuthorHidden: (username: string, hidden: boolean) =>
    set({ hiddenAuthors: { ...state.hiddenAuthors, [username]: hidden } }),
}

export function useReactions() {
  return useSyncExternalStore(subscribe, () => state)
}
