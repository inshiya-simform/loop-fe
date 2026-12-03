import { cn } from 'cn'
import { useMemo, useState } from 'react'
import { Link } from 'react-router'

import { MobileScreen } from '@/components/layout/app-shell'
import { MobileNav } from '@/components/layout/mobile-nav'
import { AddPersonIcon, BlendIcon, CheckIcon, CloseIcon, SearchOffIcon } from '@/components/icons'
import { Avatar } from '@/components/ui/avatar'
import { Button, IconButton } from '@/components/ui/button'
import { SearchField } from '@/components/ui/field'
import { showToast } from '@/components/ui/toast'
import { blendDetailPath, paths } from '@/config/paths'
import { useAuth } from '@/features/auth/auth-context'
import { useBlends } from '@/features/blend/api'
import {
  matchesPerson,
  searchDirectory,
  useFriends,
  type FriendRow,
  type Person,
} from '@/features/friends/api'
import { useIsDesktop } from '@/hooks/use-media-query'

type Segment = 'friends' | 'requests' | 'sent'

export default function FriendsPage() {
  return useIsDesktop() ? <WebFriends /> : <MobileFriends />
}

function useInviteLink(placement: 'mobile' | 'web') {
  const { user } = useAuth()
  return async () => {
    await navigator.clipboard
      .writeText(`${window.location.origin}/u/${user.username}`)
      .catch(() => {})
    showToast('Invite link copied', { placement })
  }
}

function SegmentTabs({
  value,
  onChange,
  counts,
  pending,
  layout,
}: {
  value: Segment
  onChange: (s: Segment) => void
  counts: Record<Segment, number>
  pending: number
  layout: 'mobile' | 'web'
}) {
  return (
    <div
      role="tablist"
      aria-label="Friend lists"
      className={cn(
        'gap-1 rounded-full bg-surface-2 p-1',
        layout === 'mobile' ? 'grid grid-cols-3' : 'flex flex-wrap self-start',
      )}
    >
      {(
        [
          ['friends', 'Friends'],
          ['requests', 'Requests'],
          ['sent', 'Sent'],
        ] as const
      ).map(([id, label]) => {
        const on = value === id
        const hot = id === 'requests' && pending > 0
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => onChange(id)}
            className={cn(
              'flex h-10 items-center justify-center rounded-full text-sm font-semibold',
              layout === 'mobile' ? 'gap-1.5' : 'gap-2 px-4',
              on ? 'bg-surface text-fg shadow-[0_1px_3px_rgba(17,17,20,0.12)]' : 'text-muted',
            )}
          >
            {label}
            <span
              className={cn(
                'inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px]',
                hot ? 'bg-lime text-ink' : 'bg-border text-fg-2',
              )}
            >
              {id === 'requests' ? pending : counts[id]}
            </span>
          </button>
        )
      })}
    </div>
  )
}

function FriendActions({
  row,
  segment,
  layout,
}: {
  row: FriendRow
  segment: Segment
  layout: 'mobile' | 'web'
}) {
  const { accept, decline, cancelSent } = useFriends()
  const { data: blends } = useBlends()
  const web = layout === 'web'

  if (segment === 'requests' && row.accepted) {
    return (
      <span
        className={cn(
          'flex items-center gap-1.5 rounded-full bg-lime px-3 text-[13px] font-semibold text-ink',
          web ? 'h-[34px]' : 'h-8',
        )}
      >
        <CheckIcon size={14} />
        {web ? 'Now friends' : 'Friends'}
      </span>
    )
  }
  if (segment === 'requests') {
    return (
      <div className={cn('flex', web ? 'gap-2' : 'gap-1.5')}>
        <Button size="xs" className={web ? 'px-[18px] text-sm' : ''} onClick={() => accept(row.id)}>
          Accept
        </Button>
        {web ? (
          <Button
            variant="outline"
            size="xs"
            className="px-4 text-sm text-fg-2"
            onClick={() => decline(row.id)}
          >
            Decline
          </Button>
        ) : (
          <IconButton
            aria-label={`Decline ${row.name}`}
            size="sm"
            className="border-border"
            onClick={() => decline(row.id)}
          >
            <CloseIcon size={16} />
          </IconButton>
        )}
      </div>
    )
  }
  if (segment === 'sent') {
    return (
      <Button
        variant="outline"
        size="xs"
        className={cn('text-fg-2', web && 'px-4 text-sm')}
        onClick={() => cancelSent(row.id)}
      >
        {web ? 'Cancel request' : 'Cancel'}
      </Button>
    )
  }
  const existing = blends?.blends.find((b) => b.friend.id === row.id)
  return (
    <Button asChild variant="outline" size="xs" className={cn('gap-1.5', web && 'px-4 text-sm')}>
      <Link to={existing ? blendDetailPath(existing.id) : `${paths.blend}?with=${row.id}`}>
        <BlendIcon size={16} strokeWidth={2.2} />
        Blend
      </Link>
    </Button>
  )
}

function FriendRowItem({
  row,
  segment,
  layout,
}: {
  row: FriendRow
  segment: Segment
  layout: 'mobile' | 'web'
}) {
  const web = layout === 'web'
  return (
    <div
      className={cn(
        'flex items-center rounded-[18px] bg-surface',
        web ? 'min-h-[76px] flex-wrap gap-3.5 px-4 py-3.5' : 'min-h-[72px] gap-3 p-3',
      )}
    >
      <Avatar initials={row.initials} color={row.color} size={48} className="text-base" />
      <div className={cn('flex min-w-0 flex-col gap-0.5', web ? 'flex-[1_1_160px]' : 'flex-1')}>
        <span className="text-[15px] font-semibold">{row.name}</span>
        <span className="text-[13px] text-muted">
          @{row.handle} · {row.sub}
        </span>
      </div>
      <FriendActions row={row} segment={segment} layout={layout} />
    </div>
  )
}

function DirectoryResult({ person, layout }: { person: Person; layout: 'mobile' | 'web' }) {
  const { data, toggleRequest } = useFriends()
  const sent = !!data?.requested[person.id]
  return (
    <div
      className={cn(
        'flex items-center gap-3',
        layout === 'mobile' && 'rounded-[18px] bg-surface p-3',
      )}
    >
      <Avatar initials={person.initials} color={person.color} size={44} className="text-sm" />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-sm font-semibold">{person.name}</span>
        <span className="text-xs text-muted">@{person.handle}</span>
      </span>
      <Button
        variant={sent ? 'outline' : 'panel'}
        size="xs"
        className={cn('h-9', sent && 'text-fg-2')}
        aria-pressed={sent}
        onClick={() => toggleRequest(person.id)}
      >
        {sent ? 'Requested' : 'Add friend'}
      </Button>
    </div>
  )
}

function useFriendLists(query: string) {
  const friends = useFriends()
  const data = friends.data
  return useMemo(() => {
    const lists: Record<Segment, FriendRow[]> = {
      friends: data?.friends ?? [],
      requests: data?.requests ?? [],
      sent: data?.sent ?? [],
    }
    const filtered = (s: Segment) => lists[s].filter((r) => matchesPerson(r, query))
    const known = new Set([...lists.friends, ...lists.requests, ...lists.sent].map((r) => r.id))
    return {
      ...friends,
      lists,
      filtered,
      directory: searchDirectory(query, known),
      counts: {
        friends: data?.friendCount ?? 0,
        requests: friends.pending,
        sent: lists.sent.length,
      },
    }
  }, [friends, data, query])
}

function MobileFriends() {
  const [segment, setSegment] = useState<Segment>('requests')
  const [query, setQuery] = useState('')
  const { filtered, directory, counts, pending, status } = useFriendLists(query)
  const copyInvite = useInviteLink('mobile')
  const rows = filtered(segment)
  const searching = query.trim().length > 0
  const nothing = searching && rows.length === 0 && directory.length === 0

  return (
    <MobileScreen>
      <header className="flex flex-col gap-3.5 px-4 pt-5 pb-3">
        <h1 className="m-0 font-display text-[28px] font-bold tracking-[-0.5px]">Friends</h1>
        <SearchField
          label="Search by name or username"
          placeholder="Search by name or @username"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          inputClassName={cn(
            'border-[1.5px]',
            searching ? 'border-2 border-fg' : 'border-border-soft',
          )}
        />
        {!nothing && (
          <SegmentTabs
            value={segment}
            onChange={setSegment}
            counts={counts}
            pending={pending}
            layout="mobile"
          />
        )}
      </header>

      {nothing ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-[18px] px-10 pb-20 text-center">
          <span className="flex size-[72px] items-center justify-center rounded-3xl bg-surface-2">
            <SearchOffIcon size={32} />
          </span>
          <div className="flex flex-col gap-2">
            <p className="m-0 font-display text-[22px] font-bold">
              No one found for “{query.trim()}”
            </p>
            <p className="m-0 text-[15px] leading-normal text-muted">
              Check the spelling, or invite them with your profile link.
            </p>
          </div>
          <Button variant="outline-strong" size="lg" onClick={copyInvite}>
            Copy invite link
          </Button>
        </div>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-4 pt-1 pb-4">
          {status === 'pending' && (
            <p className="m-0 py-6 text-center text-sm text-muted">Loading…</p>
          )}
          {segment === 'requests' && rows.length > 0 && (
            <p className="my-1 text-[13px] font-semibold text-muted">Wants to be friends</p>
          )}
          {rows.map((row) => (
            <FriendRowItem key={row.id} row={row} segment={segment} layout="mobile" />
          ))}
          {status === 'success' && rows.length === 0 && !searching && (
            <p className="m-0 py-6 text-center text-sm text-muted">
              {segment === 'requests'
                ? 'No new requests.'
                : segment === 'sent'
                  ? 'No pending requests.'
                  : 'No friends yet.'}
            </p>
          )}
          {searching && directory.length > 0 && (
            <>
              <p className="mt-2 mb-1 text-[13px] font-semibold text-muted">People on Loop</p>
              {directory.map((p) => (
                <DirectoryResult key={p.id} person={p} layout="mobile" />
              ))}
            </>
          )}
          {segment === 'requests' && !searching && (
            <div className="mt-2 flex items-center gap-3 rounded-[18px] border-[1.5px] border-dashed border-border-strong p-4">
              <AddPersonIcon size={28} />
              <span className="flex-1 text-sm leading-[1.4] text-fg-2">
                Invite friends with your profile link
              </span>
              <button type="button" onClick={copyInvite} className="text-sm font-semibold text-fg">
                Copy
              </button>
            </div>
          )}
        </div>
      )}

      <MobileNav />
    </MobileScreen>
  )
}

function WebFriends() {
  const [segment, setSegment] = useState<Segment>('requests')
  const [search, setSearch] = useState('')
  const { lists, directory, counts, pending, status } = useFriendLists(search)
  const copyInvite = useInviteLink('web')
  const rows = lists[segment]

  return (
    <main className="flex min-w-0 flex-wrap items-start gap-8 p-10">
      <section className="flex max-w-[760px] flex-[999_1_480px] flex-col gap-[18px]">
        <h1 className="m-0 font-display text-[32px] font-bold tracking-[-1px]">Friends</h1>
        <SegmentTabs
          value={segment}
          onChange={setSegment}
          counts={counts}
          pending={pending}
          layout="web"
        />
        <div className="flex flex-col gap-2">
          {status === 'pending' && <p className="m-0 py-6 text-sm text-muted">Loading…</p>}
          {rows.map((row) => (
            <FriendRowItem key={row.id} row={row} segment={segment} layout="web" />
          ))}
          {status === 'success' && rows.length === 0 && (
            <p className="m-0 rounded-[18px] bg-surface p-6 text-center text-sm text-muted">
              {segment === 'requests'
                ? 'No new requests.'
                : segment === 'sent'
                  ? 'No pending requests.'
                  : 'No friends yet.'}
            </p>
          )}
        </div>
      </section>

      <aside className="flex max-w-[380px] flex-[1_1_300px] flex-col gap-4 rounded-[22px] bg-surface p-5">
        <h2 className="m-0 font-display text-xl font-bold">Find people</h2>
        <SearchField
          label="Search by name or username"
          placeholder="Search by name or @username"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          inputClassName={cn(
            'h-[46px] border-[1.5px] bg-surface',
            search ? 'border-2 border-fg' : 'border-border-soft',
          )}
        />
        {search.trim() && (
          <span className="text-[13px] font-semibold text-muted">
            {directory.length} {directory.length === 1 ? 'result' : 'results'}
          </span>
        )}
        {directory.map((p) => (
          <DirectoryResult key={p.id} person={p} layout="web" />
        ))}
        {search.trim() && directory.length === 0 && (
          <p className="m-0 text-sm text-muted">
            No one found for “{search.trim()}”. Invite them with your profile link.
          </p>
        )}
        <div className="h-px bg-line" />
        <Button variant="outline" size="sm" onClick={copyInvite}>
          Copy invite link
        </Button>
      </aside>
    </main>
  )
}
