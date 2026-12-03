import { cn } from 'cn'
import { Link, useLocation } from 'react-router'

import { BlendIcon, FriendsIcon, HomeIcon, PlusIcon } from '@/components/icons'
import { Avatar } from '@/components/ui/avatar'
import { paths } from '@/config/paths'
import { useAuth } from '@/features/auth/auth-context'

type Tab = 'home' | 'friends' | 'blend' | 'profile'

function activeTab(pathname: string): Tab | null {
  if (pathname === paths.home) return 'home'
  if (pathname.startsWith(paths.friends)) return 'friends'
  if (pathname.startsWith(paths.blend)) return 'blend'
  if (pathname.startsWith(paths.profile)) return 'profile'
  return null
}

/**
 * Bottom tab bar.
 * - `stage`: under the full-bleed reel (no fill, lime "new reel" button).
 * - `surface`: on regular screens (surface fill, top border, panel "new reel" button).
 */
export function MobileNav({ variant = 'surface' }: { variant?: 'stage' | 'surface' }) {
  const { pathname } = useLocation()
  const { user } = useAuth()
  const active = activeTab(pathname)
  const stage = variant === 'stage'
  const idle = stage ? 'text-nav-icon' : 'text-muted-2'
  const on = stage ? 'text-app-fg' : 'text-fg'
  const dot = <span aria-hidden className={cn('size-1 rounded-full', stage ? 'bg-dot' : 'bg-fg')} />
  const item = 'flex size-[52px] flex-col items-center justify-center gap-[3px]'

  return (
    <nav
      aria-label="Main"
      className={cn(
        'box-content flex h-[76px] flex-none items-center justify-around px-2 pb-[env(safe-area-inset-bottom)]',
        !stage && 'border-t border-border-soft bg-surface',
      )}
    >
      <Link
        to={paths.home}
        aria-label="Home"
        aria-current={active === 'home' ? 'page' : undefined}
        className={item}
      >
        <HomeIcon filled={active === 'home'} className={active === 'home' ? on : idle} />
        {active === 'home' && dot}
      </Link>
      <Link
        to={paths.friends}
        aria-label="Friends"
        aria-current={active === 'friends' ? 'page' : undefined}
        className={item}
      >
        <FriendsIcon filled={active === 'friends'} className={active === 'friends' ? on : idle} />
        {active === 'friends' && dot}
      </Link>
      <Link
        to={paths.upload}
        aria-label="New reel"
        className={cn(
          'flex h-11 w-14 items-center justify-center rounded-[14px]',
          stage ? 'bg-lime text-ink' : 'bg-panel text-lime',
        )}
      >
        <PlusIcon />
      </Link>
      <Link
        to={paths.blend}
        aria-label="Blend"
        aria-current={active === 'blend' ? 'page' : undefined}
        className={item}
      >
        <BlendIcon
          size={26}
          strokeWidth={active === 'blend' ? 2.4 : 2}
          className={active === 'blend' ? on : idle}
        />
        {active === 'blend' && dot}
      </Link>
      <Link
        to={paths.profile}
        aria-label="Profile"
        aria-current={active === 'profile' ? 'page' : undefined}
        className={item}
      >
        <Avatar
          initials={user.initials}
          color={user.color}
          size={28}
          className="text-[11px]"
          style={active === 'profile' ? { boxShadow: '0 0 0 2px var(--text)' } : undefined}
        />
      </Link>
    </nav>
  )
}
