import { Link } from 'react-router'

import { Button } from '@/components/ui/button'
import { Logo } from '@/components/ui/logo'
import { paths } from '@/config/paths'

export default function NotFoundPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-5 bg-bg p-6 text-center text-fg">
      <Logo tile="panel" />
      <h1 className="m-0 font-display text-[28px] font-bold tracking-[-0.5px]">Page not found</h1>
      <p className="m-0 text-[15px] text-muted">That link doesn’t go anywhere on Loop.</p>
      <Button asChild size="lg">
        <Link to={paths.home}>Back to reels</Link>
      </Button>
    </main>
  )
}
