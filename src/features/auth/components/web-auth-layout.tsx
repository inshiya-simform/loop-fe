import { cn } from 'cn'
import type { ReactNode } from 'react'
import { Link } from 'react-router'

import { HEART_PATH, PlayIcon } from '@/components/icons'
import { Logo } from '@/components/ui/logo'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { paths } from '@/config/paths'

/** Web: brand panel on the left, form on the right (WebAuth design). */
export function WebAuthLayout({
  tab,
  children,
}: {
  tab?: 'signup' | 'login'
  children: ReactNode
}) {
  return (
    <div className="flex min-h-dvh flex-wrap bg-bg text-fg">
      <section className="relative flex min-h-[420px] flex-[1_1_460px] flex-col justify-between gap-10 overflow-hidden bg-panel px-14 py-12 text-white">
        <Logo />

        <div aria-hidden className="relative flex items-end justify-center gap-4">
          <div className="relative h-[266px] w-[150px] -rotate-6 overflow-hidden rounded-[20px] bg-[#23395B]">
            <span className="absolute top-10 right-4 size-16 rounded-full bg-[#F4A259]" />
          </div>
          <div className="relative z-[1] flex h-80 w-[180px] items-center justify-center rounded-3xl bg-lime text-ink">
            <span className="flex size-16 items-center justify-center rounded-full bg-panel text-lime">
              <PlayIcon size={26} />
            </span>
            <span className="absolute bottom-3 left-3 flex h-[30px] items-center gap-1.5 rounded-full bg-primary px-2.5 text-xs font-semibold text-on-primary">
              <svg width="14" height="14" viewBox="0 0 24 24">
                <path d={HEART_PATH} fill="#FF4D6D" />
              </svg>
              12.4k
            </span>
          </div>
          <div className="relative h-[266px] w-[150px] rotate-6 overflow-hidden rounded-[20px] bg-[#3D2C4E]">
            <span className="absolute top-[50px] left-[18px] size-14 rounded-full bg-[#E9C46A]" />
          </div>
        </div>

        <div className="relative flex max-w-[460px] flex-col gap-3">
          <h1 className="m-0 font-display text-[44px] leading-[1.05] font-bold tracking-[-1.5px]">
            Short videos, picked for you. Shared with friends.
          </h1>
          <p className="m-0 text-base leading-normal text-[#C9C9D1]">
            Watch, post and blend your taste with one friend at a time.
          </p>
        </div>
      </section>

      <section className="relative flex flex-[1_1_460px] items-center justify-center px-6 py-12">
        <div className="absolute top-6 right-6">
          <ThemeToggle />
        </div>
        <div className="flex w-full max-w-[420px] flex-col gap-7">
          {tab && (
            <nav
              aria-label="Account"
              className="grid grid-cols-2 gap-1 rounded-full bg-surface-2 p-1"
            >
              {(
                [
                  ['signup', 'Sign up', paths.signup],
                  ['login', 'Log in', paths.login],
                ] as const
              ).map(([id, label, to]) => (
                <Link
                  key={id}
                  to={to}
                  replace
                  aria-current={tab === id ? 'page' : undefined}
                  className={cn(
                    'flex h-11 items-center justify-center rounded-full text-[15px] font-semibold',
                    tab === id
                      ? 'bg-surface text-fg shadow-[0_1px_3px_rgba(17,17,20,0.12)]'
                      : 'text-muted',
                  )}
                >
                  {label}
                </Link>
              ))}
            </nav>
          )}
          {children}
        </div>
      </section>
    </div>
  )
}
