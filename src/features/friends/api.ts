import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useCallback } from 'react'

import { delay } from '@/lib/mock'

export type Person = {
  id: string
  initials: string
  name: string
  handle: string
  color: string
}

export type FriendRow = Person & { sub: string; accepted?: boolean }

export type FriendsData = {
  friendCount: number
  friends: FriendRow[]
  requests: FriendRow[]
  sent: FriendRow[]
  /** ids of people from search results we've sent a request to */
  requested: Record<string, boolean>
}

const p = (initials: string, name: string, handle: string, color: string): Person => ({
  id: handle,
  initials,
  name,
  handle,
  color,
})

export const PEOPLE = {
  aarav: p('AK', 'Aarav Kapoor', 'aarav.k', '#CFE3FF'),
  sana: p('SN', 'Sana Noor', 'sana.n', '#FFD7C2'),
  meera: p('MP', 'Meera Pillai', 'meera.p', '#E5D9FF'),
  dev: p('DV', 'Dev Varma', 'devv', '#FFE8A3'),
  rohan: p('RJ', 'Rohan Joshi', 'rohanj', '#D9F5E3'),
  zoya: p('ZK', 'Zoya Khan', 'zoya.k', '#FFD7C2'),
  kabir: p('KT', 'Kabir Thakur', 'kabir.t', '#CFE3FF'),
  nila: p('NL', 'Nila Lal', 'nila', '#D9F5E3'),
  tara: p('TM', 'Tara Menon', 'taram', '#E5D9FF'),
  yash: p('YS', 'Yash Shah', 'yash.s', '#FFE8A3'),
  riya: p('RI', 'Riya Iyer', 'riya.i', '#FFE8A3'),
  rishi: p('RB', 'Rishi Bose', 'rishib', '#D9F5E3'),
  arin: p('AR', 'Arin Rao', 'arin.ri', '#CFE3FF'),
}

/** People you message most: the share sheet's grid. */
export const SHARE_CONTACTS: Person[] = [
  PEOPLE.aarav,
  PEOPLE.sana,
  PEOPLE.rohan,
  PEOPLE.meera,
  PEOPLE.dev,
  PEOPLE.zoya,
  PEOPLE.kabir,
  PEOPLE.nila,
]

const DIRECTORY: Person[] = Object.values(PEOPLE)

const INITIAL: FriendsData = {
  friendCount: 138,
  friends: [
    { ...PEOPLE.aarav, sub: '12 mutual' },
    { ...PEOPLE.sana, sub: '8 mutual' },
    { ...PEOPLE.meera, sub: '5 mutual' },
    { ...PEOPLE.dev, sub: '3 mutual' },
    { ...PEOPLE.rohan, sub: '9 mutual' },
  ],
  requests: [
    { ...PEOPLE.zoya, sub: '4 mutual' },
    { ...PEOPLE.kabir, sub: '2 mutual' },
    { ...PEOPLE.nila, sub: '7 mutual' },
  ],
  sent: [
    { ...PEOPLE.tara, sub: 'Sent 2d ago' },
    { ...PEOPLE.yash, sub: 'Sent 5d ago' },
  ],
  requested: { [PEOPLE.riya.id]: true },
}

const KEY = ['friends'] as const

export function useFriends() {
  const qc = useQueryClient()
  const query = useQuery({
    queryKey: KEY,
    queryFn: async () => {
      await delay()
      return INITIAL
    },
    staleTime: Infinity,
  })

  const update = useCallback(
    (fn: (d: FriendsData) => FriendsData) =>
      qc.setQueryData<FriendsData>(KEY, (d) => (d ? fn(d) : d)),
    [qc],
  )

  const accept = useCallback(
    (id: string) =>
      update((d) => {
        const row = d.requests.find((r) => r.id === id)
        return {
          ...d,
          friendCount: d.friendCount + 1,
          requests: d.requests.map((r) => (r.id === id ? { ...r, accepted: true } : r)),
          friends: row ? [{ ...row, accepted: undefined }, ...d.friends] : d.friends,
        }
      }),
    [update],
  )

  const decline = useCallback(
    (id: string) => update((d) => ({ ...d, requests: d.requests.filter((r) => r.id !== id) })),
    [update],
  )

  const cancelSent = useCallback(
    (id: string) => update((d) => ({ ...d, sent: d.sent.filter((r) => r.id !== id) })),
    [update],
  )

  const toggleRequest = useCallback(
    (id: string) =>
      update((d) => ({ ...d, requested: { ...d.requested, [id]: !d.requested[id] } })),
    [update],
  )

  const pending = query.data?.requests.filter((r) => !r.accepted).length ?? 0

  return { ...query, pending, accept, decline, cancelSent, toggleRequest }
}

/** Matches name or @handle, case-insensitive. */
export function matchesPerson(person: Person, q: string) {
  const s = q.trim().replace(/^@/, '').toLowerCase()
  if (!s) return true
  return person.name.toLowerCase().includes(s) || person.handle.toLowerCase().includes(s)
}

export function searchDirectory(q: string, exclude: Set<string>) {
  if (!q.trim()) return []
  return DIRECTORY.filter((person) => !exclude.has(person.id) && matchesPerson(person, q))
}
