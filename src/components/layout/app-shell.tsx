import { Navigate, Outlet, useLocation } from 'react-router'

import { paths } from '@/config/paths'
import { useAuth } from '@/features/auth/auth-context'
import { useIsDesktop } from '@/hooks/use-media-query'

import { WebSidebar } from './web-sidebar'

/** Signed-in area: web sidebar on desktop; mobile screens bring their own tab bar. */
export function AppShell() {
  const { session } = useAuth()
  const location = useLocation()
  const desktop = useIsDesktop()

  if (!session) return <Navigate to={paths.login} replace state={{ from: location }} />

  if (!desktop) return <Outlet />

  return (
    <div className="flex min-h-dvh bg-bg text-fg">
      <WebSidebar />
      <div className="min-w-0 flex-1">
        <Outlet />
      </div>
    </div>
  )
}

/** Auth screens: bounce signed-in users to the feed. */
export function PublicOnly() {
  const { session } = useAuth()
  if (session) return <Navigate to={paths.home} replace />
  return <Outlet />
}

/** Full-height mobile screen frame. */
export function MobileScreen({
  className = 'bg-bg text-fg',
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={`relative flex h-dvh flex-col overflow-hidden ${className}`}>{children}</div>
  )
}
