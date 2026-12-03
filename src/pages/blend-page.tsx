import { DropdownMenu } from 'radix-ui'
import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router'

import { MobileScreen } from '@/components/layout/app-shell'
import { MobileNav } from '@/components/layout/mobile-nav'
import { BackIcon, BlendIcon, ChevronRightIcon, MoreIcon, PlayIcon } from '@/components/icons'
import { AvatarPair } from '@/components/ui/avatar'
import { Button, IconButton } from '@/components/ui/button'
import { showToast } from '@/components/ui/toast'
import { blendDetailPath, paths } from '@/config/paths'
import { useAuth } from '@/features/auth/auth-context'
import { firstName, useBlends, type Blend, type BlendCandidate } from '@/features/blend/api'
import {
  BlendFilters,
  BlendReelCard,
  CandidateOption,
  type BlendFilter,
} from '@/features/blend/components/blend-parts'
import { useIsDesktop } from '@/hooks/use-media-query'

/** /blend and /blend/:id */
export default function BlendPage() {
  const desktop = useIsDesktop()
  const { id } = useParams()
  const { data, status } = useBlends()

  if (status !== 'success') {
    return <div className="flex h-dvh items-center justify-center text-sm text-muted">Loading…</div>
  }

  const blend = id ? data.blends.find((b) => b.id === id) : undefined
  if (id && !blend) return <Navigate to={paths.blend} replace />

  if (desktop) return <WebBlend blend={blend ?? data.blends[0]} />
  return blend ? <MobileBlend blend={blend} /> : <MobileBlendStart />
}

/** Picked candidate (defaults to ?with=… or the first friend without a blend) and the start action. */
function useStartBlend() {
  const { data, startBlend } = useBlends()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const taken = new Set(data?.blends.map((b) => b.friend.id))
  const available = data?.candidates.filter((c) => !taken.has(c.id)) ?? []
  const preferred = params.get('with')
  const [picked, setPicked] = useState<string | null>(
    () => available.find((c) => c.id === preferred)?.id ?? available[0]?.id ?? null,
  )
  const current = available.find((c) => c.id === picked) ?? available[0]

  const start = () => {
    if (!current) return
    const blend = startBlend(current)
    navigate(blendDetailPath(blend.id))
  }

  return {
    candidates: data?.candidates ?? [],
    taken,
    current,
    pick: (c: BlendCandidate) => setPicked(c.id),
    start,
    cta: current ? `Start blend with ${firstName(current)}` : 'Everyone’s blended',
  }
}

function useBlendFilter(blend: Blend) {
  const [filter, setFilter] = useState<BlendFilter>('all')
  const reels = blend.reels.filter((r) => filter === 'all' || r.source === filter)
  return { filter, setFilter, reels }
}

function MobileBlendStart() {
  const { user } = useAuth()
  const { data } = useBlends()
  const s = useStartBlend()

  return (
    <MobileScreen>
      <header className="px-4 pt-5 pb-2">
        <h1 className="m-0 font-display text-[28px] font-bold tracking-[-0.5px]">Blend</h1>
      </header>

      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 pt-2 pb-2">
        <div className="relative flex flex-col gap-3.5 overflow-hidden rounded-3xl bg-panel p-5 text-white">
          <svg
            className="absolute -top-5 -right-5"
            width="160"
            height="120"
            viewBox="0 0 160 120"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="60" cy="60" r="50" stroke="#D4FF3A" strokeWidth="3" />
            <circle cx="100" cy="60" r="50" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="3" />
          </svg>
          <span className="text-xs font-semibold tracking-[0.6px] text-lime uppercase">
            How it works
          </span>
          <p className="m-0 max-w-[260px] font-display text-[22px] leading-[1.2] font-bold">
            Mix your taste with one friend
          </p>
          <p className="m-0 max-w-[300px] text-sm leading-normal text-[#C9C9D1]">
            You both get one shared feed of reels picked from what each of you likes. One blend per
            pair of friends.
          </p>
        </div>

        {data?.blends.map((b) => (
          <Link
            key={b.id}
            to={blendDetailPath(b.id)}
            className="flex items-center gap-3 rounded-[18px] bg-surface p-3 text-fg"
          >
            <AvatarPair
              a={user}
              b={b.friend}
              size={44}
              overlap={22}
              ring={2}
              ringColor="var(--surface)"
            />
            <span className="flex flex-1 flex-col gap-0.5">
              <span className="text-[15px] font-semibold">You + {firstName(b.friend)}</span>
              <span className="text-[13px] text-muted">
                {b.match}% match · {b.newCount} new reels
              </span>
            </span>
            <ChevronRightIcon size={20} />
          </Link>
        ))}

        <fieldset className="m-0 flex flex-col gap-1.5 border-0 p-0">
          <legend className="mb-2 p-0 text-[13px] font-semibold text-muted">
            Start a new blend with
          </legend>
          {s.candidates.map((c) => (
            <CandidateOption
              key={c.id}
              candidate={c}
              taken={s.taken.has(c.id)}
              selected={s.current?.id === c.id}
              onPick={() => s.pick(c)}
              size="mobile"
            />
          ))}
        </fieldset>
      </div>

      <div className="px-4 pt-3 pb-4">
        <Button size="xl" className="w-full gap-2.5" disabled={!s.current} onClick={s.start}>
          <BlendIcon size={20} strokeWidth={2.4} className="text-lime" />
          {s.cta}
        </Button>
      </div>
      <MobileNav />
    </MobileScreen>
  )
}

function BlendMenu({ blend, trigger }: { blend: Blend; trigger: React.ReactNode }) {
  const { leaveBlend } = useBlends()
  const navigate = useNavigate()
  const desktop = useIsDesktop()
  const item =
    'flex min-h-11 cursor-pointer items-center rounded-xl px-3 text-sm text-fg outline-none data-[highlighted]:bg-line'
  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger asChild>{trigger}</DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className="z-30 w-56 rounded-[18px] border border-line bg-surface p-2 shadow-[0_12px_32px_rgba(0,0,0,0.25)]"
        >
          <DropdownMenu.Item
            className={item}
            onSelect={async () => {
              await navigator.clipboard
                .writeText(`${window.location.origin}/blend/${blend.id}`)
                .catch(() => {})
              showToast('Blend link copied', { placement: desktop ? 'web' : 'mobile' })
            }}
          >
            Copy blend link
          </DropdownMenu.Item>
          <DropdownMenu.Item
            className={`${item} text-danger`}
            onSelect={() => {
              leaveBlend(blend.id)
              navigate(paths.blend, { replace: true })
            }}
          >
            Leave blend
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}

function MobileBlend({ blend }: { blend: Blend }) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { filter, setFilter, reels } = useBlendFilter(blend)
  const name = firstName(blend.friend)

  return (
    <MobileScreen>
      <section className="flex flex-col gap-4 rounded-b-[28px] bg-panel px-4 py-5 text-white">
        <div className="flex items-center justify-between">
          <IconButton asChild aria-label="Back" variant="panel">
            <Link to={paths.blend}>
              <BackIcon size={20} />
            </Link>
          </IconButton>
          <span className="text-xs font-semibold tracking-[0.6px] text-lime uppercase">Blend</span>
          <BlendMenu
            blend={blend}
            trigger={
              <IconButton aria-label="Blend settings" variant="panel">
                <MoreIcon size={20} />
              </IconButton>
            }
          />
        </div>
        <div className="flex items-center gap-4">
          <AvatarPair a={user} b={blend.friend} size={60} overlap={24} ring={3} />
          <div className="flex flex-col gap-1">
            <h1 className="m-0 font-display text-2xl font-bold tracking-[-0.5px]">You + {name}</h1>
            <span className="text-sm text-[#C9C9D1]">
              <strong className="font-bold text-lime">{blend.match}%</strong> taste match
            </span>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {blend.tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-panel-2 px-2.5 py-1.5 text-xs font-semibold text-[#E6E6EA]"
            >
              {t}
            </span>
          ))}
        </div>
        <Button
          variant="lime"
          size="md"
          className="text-[15px]"
          onClick={() => navigate(paths.home)}
        >
          <PlayIcon size={18} />
          Play blend
        </Button>
      </section>

      <div className="px-4 pt-4 pb-3">
        <BlendFilters
          value={filter}
          onChange={setFilter}
          friendName={name}
          total={blend.reels.length}
          size="mobile"
        />
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-2 content-start gap-2 overflow-y-auto px-4 pb-4">
        {reels.map((r) => (
          <BlendReelCard key={r.id} reel={r} me={user} friend={blend.friend} size="mobile" />
        ))}
      </div>
      <MobileNav />
    </MobileScreen>
  )
}

function WebBlend({ blend }: { blend: Blend | undefined }) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const s = useStartBlend()

  return (
    <main className="flex min-w-0 flex-wrap items-start gap-8 p-10">
      <section className="flex flex-[999_1_520px] flex-col gap-5">
        {blend ? (
          <WebBlendDetail blend={blend} me={user} onPlay={() => navigate(paths.home)} />
        ) : (
          <div className="relative flex flex-col gap-3 overflow-hidden rounded-[28px] bg-panel p-7 text-white">
            <span className="text-xs font-semibold tracking-[0.6px] text-lime uppercase">
              How it works
            </span>
            <h1 className="m-0 font-display text-[34px] font-bold tracking-[-1px]">
              Mix your taste with one friend
            </h1>
            <p className="m-0 max-w-[520px] text-[15px] leading-normal text-[#C9C9D1]">
              You both get one shared feed of reels picked from what each of you likes. One blend
              per pair of friends.
            </p>
          </div>
        )}
      </section>

      <aside className="flex max-w-[340px] flex-[1_1_280px] flex-col gap-4">
        <div className="flex flex-col gap-3.5 rounded-[22px] bg-surface p-5">
          <h2 className="m-0 font-display text-lg font-bold">Start a new blend</h2>
          <p className="m-0 text-[13px] leading-normal text-muted">
            One blend per pair of friends. You both see the same shared feed.
          </p>
          {s.candidates.map((c) => (
            <CandidateOption
              key={c.id}
              candidate={c}
              taken={s.taken.has(c.id)}
              selected={s.current?.id === c.id}
              onPick={() => s.pick(c)}
              size="web"
            />
          ))}
          <Button size="md" disabled={!s.current} onClick={s.start}>
            {s.cta}
          </Button>
        </div>
      </aside>
    </main>
  )
}

function WebBlendDetail({
  blend,
  me,
  onPlay,
}: {
  blend: Blend
  me: { initials: string; color: string }
  onPlay: () => void
}) {
  const { filter, setFilter, reels } = useBlendFilter(blend)
  const name = firstName(blend.friend)
  return (
    <>
      <div className="relative flex flex-wrap items-center gap-6 overflow-hidden rounded-[28px] bg-panel p-7 text-white">
        <svg
          className="absolute -top-10 -right-10"
          width="280"
          height="200"
          viewBox="0 0 280 200"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="110" cy="100" r="90" stroke="#D4FF3A" strokeWidth="3" />
          <circle cx="180" cy="100" r="90" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="3" />
        </svg>
        <span className="relative">
          <AvatarPair a={me} b={blend.friend} size={80} overlap={28} ring={4} />
        </span>
        <div className="relative flex flex-[1_1_260px] flex-col gap-2.5">
          <span className="text-xs font-semibold tracking-[0.6px] text-lime uppercase">Blend</span>
          <h1 className="m-0 font-display text-[34px] font-bold tracking-[-1px]">You + {name}</h1>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1.5 text-sm text-[#C9C9D1]">
              <strong className="text-lime">{blend.match}%</strong> taste match
            </span>
            {blend.tags.map((t) => (
              <span
                key={t}
                className="rounded-full bg-panel-2 px-2.5 py-1.5 text-xs font-semibold text-[#E6E6EA]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="relative flex items-center gap-2">
          <Button variant="lime" size="lg" onClick={onPlay}>
            <PlayIcon size={18} />
            Play blend
          </Button>
          <BlendMenu
            blend={blend}
            trigger={
              <IconButton aria-label="Blend settings" variant="panel" size="lg">
                <MoreIcon size={20} />
              </IconButton>
            }
          />
        </div>
      </div>

      <BlendFilters
        value={filter}
        onChange={setFilter}
        friendName={name}
        total={blend.reels.length}
        size="web"
      />

      <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-3">
        {reels.map((r) => (
          <BlendReelCard key={r.id} reel={r} me={me} friend={blend.friend} size="web" />
        ))}
      </div>
    </>
  )
}
