import { cn } from 'cn'

import { FEED_TABS, type Feed } from '../api/schema'

type FeedTabsProps = {
  value: Feed
  onChange: (feed: Feed) => void
  /** video: over a reel (dark glass). stage: on the empty/error stage. */
  tone?: 'video' | 'stage'
  size?: 'mobile' | 'web'
  className?: string
}

export function FeedTabs({
  value,
  onChange,
  tone = 'video',
  size = 'mobile',
  className,
}: FeedTabsProps) {
  const mobile = size === 'mobile'
  return (
    <nav
      aria-label="Feeds"
      className={cn(
        'pointer-events-auto flex rounded-full p-1',
        mobile ? 'gap-1' : 'gap-0.5',
        tone === 'video' ? (mobile ? 'bg-black/35' : 'bg-black/40') : 'bg-stage-2',
        className,
      )}
    >
      {FEED_TABS.map((t) => {
        const on = t.id === value
        return (
          <button
            key={t.id}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(t.id)}
            className={cn(
              'rounded-full font-semibold whitespace-nowrap',
              mobile ? 'h-9 px-3.5 text-sm' : 'h-[34px] px-3 text-[13px]',
              tone === 'video'
                ? on
                  ? 'bg-white text-ink'
                  : 'text-white'
                : on
                  ? 'bg-app-fg text-app'
                  : 'text-app-fg',
            )}
          >
            {t.label}
          </button>
        )
      })}
    </nav>
  )
}
