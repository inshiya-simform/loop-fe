import { cn } from 'cn'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'

import { MobileScreen } from '@/components/layout/app-shell'
import { MobileNav } from '@/components/layout/mobile-nav'
import { FriendsIcon, LockIcon, LogoutIcon, PlayIcon, PlusIcon } from '@/components/icons'
import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose } from '@/components/ui/sheet'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { showToast } from '@/components/ui/toast'
import { paths } from '@/config/paths'
import { useAuth } from '@/features/auth/auth-context'
import { useProfile, type GridReel } from '@/features/profile/api'
import { Thumb } from '@/features/reels/components/reel-art'
import { useIsDesktop } from '@/hooks/use-media-query'

type Tab = 'mine' | 'saved'

export default function ProfilePage() {
  return useIsDesktop() ? <WebProfile /> : <MobileProfile />
}

function useLogout() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  return () => {
    logout()
    navigate(paths.login, { replace: true })
  }
}

async function shareProfile(username: string, placement: 'mobile' | 'web') {
  const url = `${window.location.origin}/u/${username}`
  if (placement === 'mobile' && navigator.share) {
    await navigator.share({ title: `@${username} on Loop`, url }).catch(() => {})
    return
  }
  await navigator.clipboard.writeText(url).catch(() => {})
  showToast('Profile link copied', { placement })
}

function StatMobile({ value, label }: { value: string | number; label: string }) {
  return (
    <>
      <span className="font-display text-xl font-bold">{value}</span>
      <span className="text-xs text-muted">{label}</span>
    </>
  )
}

function MobileProfile() {
  const { user } = useAuth()
  const { data } = useProfile()
  const [tab, setTab] = useState<Tab>('mine')
  const [logoutOpen, setLogoutOpen] = useState(false)
  const doLogout = useLogout()
  const grid = data ? data[tab] : []
  const empty = data && data.mine.length === 0

  return (
    <MobileScreen>
      <header className="flex items-center justify-between px-4 pt-5 pb-2">
        <span className="font-display text-xl font-bold">@{user.username}</span>
        <span className="flex items-center gap-2">
          <ThemeToggle />
          <Button
            variant="outline"
            size="sm"
            className="gap-2 border-border-soft px-3.5"
            onClick={() => setLogoutOpen(true)}
          >
            <LogoutIcon size={18} />
            Log out
          </Button>
        </span>
      </header>

      <section className="flex flex-col gap-4 px-4 pt-3 pb-4">
        <div className="flex items-center gap-4">
          <Avatar
            initials={user.initials}
            color={user.color}
            size={empty ? 72 : 84}
            className="font-display"
            style={empty ? undefined : { boxShadow: '0 0 0 3px var(--bg), 0 0 0 5px var(--text)' }}
          />
          <div className="grid flex-1 grid-cols-3 text-center">
            <div className="flex flex-col">
              <StatMobile value={data?.stats.reels ?? 0} label="Reels" />
            </div>
            <Link to={paths.friends} className="flex flex-col text-fg">
              <StatMobile value={data?.stats.friends ?? 0} label="Friends" />
            </Link>
            <div className="flex flex-col">
              <StatMobile value={data?.stats.likes ?? 0} label="Likes" />
            </div>
          </div>
        </div>
        {!empty && (
          <>
            <div className="flex flex-col gap-1">
              <span className="text-base font-semibold">{user.name}</span>
              {data?.bio && <span className="text-sm leading-[1.45] text-fg-2">{data.bio}</span>}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button size="sm" onClick={() => showToast('Profile editing is coming soon')}>
                Edit profile
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => void shareProfile(user.username, 'mobile')}
              >
                Share profile
              </Button>
            </div>
          </>
        )}
      </section>

      <div
        role="tablist"
        aria-label="Profile content"
        className="grid grid-cols-2 border-b border-border-soft"
      >
        {(
          [
            ['mine', 'My reels'],
            ['saved', 'Saved'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={cn(
              'h-12 text-sm font-semibold',
              tab === id ? 'text-fg shadow-[inset_0_-3px_0_var(--text)]' : 'text-muted-2',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {empty && tab === 'mine' ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-[18px] px-10 text-center">
          <div className="flex h-[132px] w-24 items-center justify-center rounded-[18px] border-2 border-dashed border-border-strong">
            <span className="flex size-12 items-center justify-center rounded-full bg-lime text-ink">
              <PlusIcon size={22} />
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <h1 className="m-0 font-display text-[22px] font-bold">Post your first reel</h1>
            <p className="m-0 text-[15px] leading-normal text-muted">
              Anything up to 60 seconds. You choose who gets to watch.
            </p>
          </div>
          <Button asChild size="lg">
            <Link to={paths.upload}>Create a reel</Link>
          </Button>
        </div>
      ) : (
        <div className="grid flex-1 grid-cols-3 content-start gap-0.5 overflow-y-auto pt-0.5">
          {grid.map((g) => (
            <MobileGridItem key={g.id} item={g} />
          ))}
        </div>
      )}

      <MobileNav />

      <Sheet
        open={logoutOpen}
        onOpenChange={setLogoutOpen}
        label="Log out"
        className="gap-3.5 px-5"
      >
        <LogoutCopy size="mobile" />
        <Button variant="danger" size="lg" onClick={doLogout}>
          Log out
        </Button>
        <SheetClose asChild>
          <Button variant="outline" size="lg">
            Cancel
          </Button>
        </SheetClose>
      </Sheet>
    </MobileScreen>
  )
}

function LogoutCopy({ size }: { size: 'mobile' | 'web' }) {
  return (
    <>
      <h2
        className={cn('m-0 font-display font-bold', size === 'mobile' ? 'text-[22px]' : 'text-2xl')}
      >
        Log out of Loop?
      </h2>
      <p className="m-0 text-[15px] leading-normal text-muted">
        Your reels and blends stay safe. You can log back in any time.
      </p>
    </>
  )
}

function VisibilityBadgeIcon({ item }: { item: GridReel }) {
  if (item.visibility === 'public') return null
  return (
    <span className="absolute right-1.5 bottom-1.5 flex size-[22px] items-center justify-center rounded-full bg-black/55 text-white">
      {item.visibility === 'private' ? (
        <LockIcon size={12} strokeWidth={2.6} role="img" aria-hidden={false} aria-label="Private" />
      ) : (
        <FriendsIcon size={12} role="img" aria-hidden={false} aria-label="Friends only" />
      )}
    </span>
  )
}

function MobileGridItem({ item }: { item: GridReel }) {
  return (
    <Thumb art={item.art} sunSize={34} sunRight={10} sunTop={14} className="aspect-[9/13]">
      <span className="absolute bottom-1.5 left-1.5 flex items-center gap-1 text-xs font-semibold text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.6)]">
        <PlayIcon size={12} />
        {item.views}
      </span>
      <VisibilityBadgeIcon item={item} />
    </Thumb>
  )
}

function WebProfile() {
  const { user } = useAuth()
  const { data } = useProfile()
  const [tab, setTab] = useState<Tab>('mine')
  const [logoutOpen, setLogoutOpen] = useState(false)
  const doLogout = useLogout()
  const grid = data ? data[tab] : []

  return (
    <main className="flex min-w-0 flex-col gap-7 p-10">
      <section className="flex flex-wrap items-center gap-7">
        <Avatar
          initials={user.initials}
          color={user.color}
          size={128}
          className="font-display text-[42px]"
          style={{ boxShadow: '0 0 0 4px var(--bg), 0 0 0 7px var(--text)' }}
        />
        <div className="flex flex-[1_1_320px] flex-col gap-3.5">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="m-0 font-display text-[30px] font-bold tracking-[-0.5px]">
              {user.name}
            </h1>
            <span className="text-[15px] text-muted">@{user.username}</span>
          </div>
          <div className="flex flex-wrap gap-7 text-[15px] text-muted">
            <span>
              <strong className="font-display text-xl text-fg">{data?.stats.reels ?? 0}</strong>{' '}
              reels
            </span>
            <Link to={paths.friends} className="text-muted no-underline">
              <strong className="font-display text-xl text-fg">{data?.stats.friends ?? 0}</strong>{' '}
              friends
            </Link>
            <span>
              <strong className="font-display text-xl text-fg">{data?.stats.likes ?? 0}</strong>{' '}
              likes
            </span>
          </div>
          {data?.bio && <p className="m-0 text-[15px] leading-normal text-fg-2">{data.bio}</p>}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            onClick={() => showToast('Profile editing is coming soon', { placement: 'web' })}
          >
            Edit profile
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => void shareProfile(user.username, 'web')}
          >
            Share profile
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="gap-2 px-4"
            onClick={() => setLogoutOpen(true)}
          >
            <LogoutIcon size={18} />
            Log out
          </Button>
        </div>
      </section>

      <div
        role="tablist"
        aria-label="Profile content"
        className="flex gap-6 border-b border-border-soft"
      >
        {(
          [
            ['mine', `My reels · ${data?.stats.reels ?? 0}`],
            ['saved', `Saved · ${data?.saved.length ?? 0}`],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={cn(
              'h-12 px-1 text-[15px] font-semibold',
              tab === id ? 'text-fg shadow-[inset_0_-3px_0_var(--text)]' : 'text-muted-2',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-3">
        {grid.map((g) => (
          <Thumb
            key={g.id}
            art={g.art}
            sunSize={56}
            sunRight={16}
            sunTop={22}
            className="aspect-[9/14] rounded-2xl"
          >
            <span className="absolute bottom-2.5 left-2.5 flex items-center gap-1 text-[13px] font-semibold text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.6)]">
              <PlayIcon size={13} />
              {g.views}
            </span>
            {g.visibility !== 'public' && (
              <span className="absolute right-2.5 bottom-2.5 flex h-6 items-center rounded-full bg-black/60 px-2 text-[11px] font-semibold text-white">
                {g.visibility === 'private' ? 'Private' : 'Friends'}
              </span>
            )}
          </Thumb>
        ))}
      </div>

      <Sheet
        open={logoutOpen}
        onOpenChange={setLogoutOpen}
        label="Log out"
        variant="center"
        className="max-w-[420px] gap-3.5 p-7"
      >
        <LogoutCopy size="web" />
        <div className="mt-2 flex gap-2.5">
          <SheetClose asChild>
            <Button variant="outline" size="md" className="flex-1">
              Cancel
            </Button>
          </SheetClose>
          <Button variant="danger" size="md" className="flex-1" onClick={doLogout}>
            Log out
          </Button>
        </div>
      </Sheet>
    </main>
  )
}
