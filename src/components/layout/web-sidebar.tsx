import { cn } from 'cn'
import { Link, useLocation, useNavigate } from 'react-router'

import {
  BlendIcon,
  FriendsIcon,
  HomeIcon,
  LogoutIcon,
  PlusIcon,
  ProfileIcon,
} from '@/components/icons'
import { Avatar, AvatarPair } from '@/components/ui/avatar'
import { Logo } from '@/components/ui/logo'
import { ThemeSwitch } from '@/components/ui/theme-toggle'
import { blendDetailPath, paths } from '@/config/paths'
import { useAuth } from '@/features/auth/auth-context'
import { firstName, useBlends } from '@/features/blend/api'
import { useFriends } from '@/features/friends/api'

type Section = 'home' | 'friends' | 'blend' | 'profile' | 'upload'

function activeSection(pathname: string): Section | null {
  if (pathname === paths.home) return 'home'
  for (const s of ['friends', 'blend', 'profile', 'upload'] as const) {
    if (pathname.startsWith(paths[s])) return s
  }
  return null
}

const NAV = [
  { id: 'home', to: paths.home, label: 'Home', Icon: HomeIcon },
  { id: 'friends', to: paths.friends, label: 'Friends', Icon: FriendsIcon },
  { id: 'blend', to: paths.blend, label: 'Blend', Icon: BlendIcon },
  { id: 'profile', to: paths.profile, label: 'Profile', Icon: ProfileIcon },
] as const

export function WebSidebar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const { pending } = useFriends()
  const { data: blendData } = useBlends()
  const active = activeSection(pathname)
  const blend = blendData?.blends[0]

  return (
    <aside className="sticky top-0 flex h-dvh w-60 flex-none flex-col gap-5 overflow-y-auto border-r border-white/6 bg-panel px-4 pt-6 pb-4 text-white">
      <Link to={paths.home} aria-label="loop home" className="px-2 py-1 text-white">
        <Logo size="sm" />
      </Link>

      <Link
        to={paths.upload}
        aria-current={active === 'upload' ? 'page' : undefined}
        className={cn(
          'flex h-[46px] flex-none items-center justify-center gap-2 rounded-[14px] bg-lime text-[15px] font-semibold text-ink',
          active === 'upload' && 'shadow-[0_0_0_3px_var(--panel),0_0_0_5px_#D4FF3A]',
        )}
      >
        <PlusIcon size={18} />
        New reel
      </Link>

      <div className="flex flex-col gap-1.5">
        <span className="px-3 text-[11px] font-semibold tracking-[0.8px] text-[#8E8E98] uppercase">
          Menu
        </span>
        <nav aria-label="Main" className="flex flex-col gap-0.5">
          {NAV.map(({ id, to, label, Icon }) => {
            const on = active === id
            return (
              <Link
                key={id}
                to={to}
                aria-current={on ? 'page' : undefined}
                className={cn(
                  'relative flex h-11 items-center gap-3 rounded-xl px-3 text-[15px]',
                  on
                    ? 'bg-panel-2 font-semibold text-white'
                    : 'font-medium text-[#C9C9D1] hover:bg-white/5',
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    'absolute top-3 bottom-3 left-0 w-[3px] rounded-[3px]',
                    on ? 'bg-lime' : 'bg-transparent',
                  )}
                />
                <Icon size={20} className={on ? 'text-lime' : 'text-[#B4B4BD]'} />
                {label}
                {id === 'friends' && pending > 0 && (
                  <span
                    aria-label={`${pending} requests`}
                    className="ml-auto flex h-[22px] min-w-[22px] items-center justify-center rounded-full bg-lime px-[7px] text-xs font-bold text-ink"
                  >
                    {pending}
                  </span>
                )}
              </Link>
            )
          })}
        </nav>
      </div>

      {blend && (
        <div className="flex flex-col gap-1.5">
          <span className="px-3 text-[11px] font-semibold tracking-[0.8px] text-[#8E8E98] uppercase">
            Your blend
          </span>
          <Link
            to={blendDetailPath(blend.id)}
            className="flex min-h-12 items-center gap-2.5 rounded-[14px] px-3 py-2 text-white hover:bg-white/5"
          >
            <AvatarPair a={user} b={blend.friend} size={28} overlap={12} ring={0} />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-sm font-semibold">You + {firstName(blend.friend)}</span>
              <span className="text-xs text-[#B4B4BD]">{blend.newCount} new reels</span>
            </span>
            {blend.newCount > 0 && <span aria-hidden className="size-2 rounded-full bg-lime" />}
          </Link>
        </div>
      )}

      <div className="mt-auto flex flex-col gap-3">
        <ThemeSwitch />
        <div className="h-px bg-white/8" />
        <div className="flex items-center gap-2.5 px-1">
          <Link to={paths.profile} className="flex min-w-0 flex-1 items-center gap-2.5 text-white">
            <Avatar initials={user.initials} color={user.color} size={36} className="text-[13px]" />
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-sm font-semibold">{user.name}</span>
              <span className="text-xs text-[#B4B4BD]">@{user.username}</span>
            </span>
          </Link>
          <button
            type="button"
            aria-label="Log out"
            title="Log out"
            onClick={() => {
              logout()
              navigate(paths.login)
            }}
            className="flex size-10 flex-none items-center justify-center rounded-xl bg-panel-2 text-[#B4B4BD] hover:text-white"
          >
            <LogoutIcon size={18} />
          </button>
        </div>
      </div>
    </aside>
  )
}
