import { cn } from 'cn'
import { useState } from 'react'

import {
  BlendIcon,
  CheckIcon,
  CloseIcon,
  DownloadIcon,
  LinkIcon,
  ShareOutIcon,
} from '@/components/icons'
import { Avatar } from '@/components/ui/avatar'
import { Button, IconButton } from '@/components/ui/button'
import { SearchField } from '@/components/ui/field'
import { Sheet, SheetClose } from '@/components/ui/sheet'
import { showToast } from '@/components/ui/toast'
import { matchesPerson, SHARE_CONTACTS } from '@/features/friends/api'

import type { Reel } from '../api/schema'

type ShareSheetProps = {
  reel: Reel | null
  open: boolean
  onOpenChange: (open: boolean) => void
  variant: 'mobile' | 'web'
}

function reelUrl(reel: Reel) {
  return `${window.location.origin}/?reel=${encodeURIComponent(reel.id)}`
}

export function ShareSheet({ reel, open, onOpenChange, variant }: ShareSheetProps) {
  const mobile = variant === 'mobile'
  const [query, setQuery] = useState('')
  const [message, setMessage] = useState('')
  const [selected, setSelected] = useState<Record<string, boolean>>({})
  const count = Object.values(selected).filter(Boolean).length
  const contacts = SHARE_CONTACTS.filter((p) => matchesPerson(p, query))

  const close = () => {
    onOpenChange(false)
    setQuery('')
    setMessage('')
    setSelected({})
  }

  const send = () => {
    if (!count) return
    showToast(`Sent to ${count} ${count === 1 ? 'friend' : 'friends'}`, { placement: variant })
    close()
  }

  const copyLink = async () => {
    if (!reel) return
    try {
      await navigator.clipboard.writeText(reelUrl(reel))
      showToast('Link copied', { placement: variant })
    } catch {
      showToast('Couldn’t copy the link', { placement: variant })
    }
  }

  const moreApps = async () => {
    if (!reel) return
    if (navigator.share) {
      await navigator.share({ title: reel.caption, url: reelUrl(reel) }).catch(() => {})
    } else {
      await copyLink()
    }
  }

  return (
    <Sheet
      open={open}
      onOpenChange={(o) => (o ? onOpenChange(true) : close())}
      label="Share reel"
      variant={mobile ? 'bottom' : 'center'}
      overlayClassName={mobile ? undefined : 'bg-black/60'}
      className={cn(mobile ? 'gap-[18px] pt-0' : 'max-w-[480px] gap-[18px] p-6')}
    >
      <div className={cn('flex items-center justify-between', mobile && 'px-5')}>
        <h2 className="m-0 font-display text-[22px] font-bold">Share to</h2>
        <SheetClose asChild>
          <IconButton aria-label="Close" variant={mobile ? 'soft' : 'line'}>
            <CloseIcon size={18} />
          </IconButton>
        </SheetClose>
      </div>

      <div className={cn(mobile && 'px-5')}>
        <SearchField
          label="Search friends"
          placeholder="Search friends"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          inputClassName={mobile ? 'bg-bg' : 'h-[46px] bg-line'}
        />
      </div>

      <div
        className={cn(
          'grid',
          mobile ? 'grid-cols-4 gap-x-2 gap-y-4 px-5' : 'grid-cols-5 gap-x-2 gap-y-3',
        )}
      >
        {contacts.map((p) => {
          const on = !!selected[p.id]
          const size = mobile ? 60 : 56
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={on}
              onClick={() => setSelected((s) => ({ ...s, [p.id]: !s[p.id] }))}
              className="flex flex-col items-center gap-1.5"
            >
              <span className="relative">
                <Avatar
                  initials={p.initials}
                  color={p.color}
                  size={size}
                  className={mobile ? 'text-lg' : 'text-base'}
                  style={
                    on
                      ? { boxShadow: '0 0 0 3px var(--surface), 0 0 0 5px var(--text)' }
                      : undefined
                  }
                />
                {on && (
                  <span
                    className={cn(
                      'absolute -right-0.5 -bottom-0.5 flex items-center justify-center rounded-full border-2 border-surface text-lime',
                      mobile ? 'size-6 bg-panel' : 'size-[22px] bg-ink',
                    )}
                  >
                    <CheckIcon size={mobile ? 12 : 11} strokeWidth={3.5} />
                  </span>
                )}
              </span>
              <span className="max-w-[72px] truncate text-xs text-fg-2">
                {p.name.split(' ')[0]}
              </span>
            </button>
          )
        })}
        {contacts.length === 0 && (
          <p className="col-span-full m-0 py-4 text-center text-sm text-muted">No one found</p>
        )}
      </div>

      <div className={cn('flex gap-2', mobile && 'px-5')}>
        <label className="flex flex-1">
          <span className="sr-only">Add a message</span>
          <input
            type="text"
            placeholder="Add a message…"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={cn(
              'h-12 w-full rounded-full border-[1.5px] border-border px-4 text-[15px] outline-none focus:border-fg',
              mobile ? 'bg-surface' : 'bg-transparent',
            )}
          />
        </label>
        <Button size="md" onClick={send} disabled={!count}>
          {count ? `Send · ${count}` : 'Send'}
        </Button>
      </div>

      {mobile ? (
        <>
          <div className="h-px bg-line" />
          <div className="grid grid-cols-4 gap-2 px-5">
            {[
              { label: 'Copy link', Icon: LinkIcon, onClick: copyLink },
              {
                label: 'Save video',
                Icon: DownloadIcon,
                onClick: () => showToast('Saved to your device', { placement: 'mobile' }),
              },
              {
                label: 'To blend',
                Icon: (p: { size: number }) => <BlendIcon {...p} r={5.5} />,
                onClick: () => {
                  showToast('Added to your blend', { placement: 'mobile' })
                  close()
                },
              },
              { label: 'More apps', Icon: ShareOutIcon, onClick: moreApps },
            ].map(({ label, Icon, onClick }) => (
              <button
                key={label}
                type="button"
                onClick={onClick}
                className="flex flex-col items-center gap-1.5 text-xs text-fg-2"
              >
                <span className="flex size-[52px] items-center justify-center rounded-full bg-bg text-fg">
                  <Icon size={22} />
                </span>
                {label}
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="flex flex-wrap gap-2 border-t border-line">
          {[
            { label: 'Copy link', onClick: copyLink },
            {
              label: 'Embed',
              onClick: async () => {
                if (!reel) return
                await navigator.clipboard
                  .writeText(`<iframe src="${reelUrl(reel)}" width="360" height="640"></iframe>`)
                  .catch(() => {})
                showToast('Embed code copied', { placement: 'web' })
              },
            },
            {
              label: 'Send to blend',
              onClick: () => {
                showToast('Added to your blend', { placement: 'web' })
                close()
              },
            },
          ].map(({ label, onClick }) => (
            <button
              key={label}
              type="button"
              onClick={onClick}
              className="mt-3.5 h-10 rounded-full border-[1.5px] border-border px-3.5 text-[13px] font-semibold text-fg hover:bg-surface-2"
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </Sheet>
  )
}
