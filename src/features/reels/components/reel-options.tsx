import { cn } from 'cn'
import { DropdownMenu } from 'radix-ui'
import type { ReactNode } from 'react'

import {
  BanIcon,
  BookmarkIcon,
  FlagIcon,
  HideUserIcon,
  LinkIcon,
  MoreIcon,
  ThumbUpIcon,
} from '@/components/icons'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose } from '@/components/ui/sheet'
import { showToast } from '@/components/ui/toast'

import type { Reel } from '../api/schema'
import { reactions, useReactions, type Interest } from '../reactions-store'

type Placement = 'mobile' | 'web'

function useReelOptionActions(reel: Reel | null, placement: Placement) {
  const { interest, saved } = useReactions()

  const mark = (value: Interest) => {
    if (!reel) return
    const previous = interest[reel.id]
    reactions.setInterest(reel.id, value)
    showToast(
      value === 'more' ? 'Got it. You’ll see more like this.' : 'Okay. You’ll see fewer like this.',
      {
        placement,
        onUndo: () => reactions.setInterest(reel.id, previous),
      },
    )
  }

  const copyLink = async () => {
    if (!reel) return
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}/?reel=${encodeURIComponent(reel.id)}`,
      )
      showToast('Link copied', { placement })
    } catch {
      showToast('Couldn’t copy the link', { placement })
    }
  }

  const hideAuthor = () => {
    if (!reel) return
    const username = reel.author.username
    reactions.setAuthorHidden(username, true)
    showToast(`You won’t see reels from @${username}`, {
      placement,
      onUndo: () => reactions.setAuthorHidden(username, false),
    })
  }

  const report = () => showToast('Thanks. We’ll review this reel.', { placement })

  return {
    interest: reel ? interest[reel.id] : undefined,
    saved: reel ? !!saved[reel.id] : false,
    mark,
    copyLink,
    hideAuthor,
    report,
  }
}

/** Mobile: bottom sheet (design: ReelOptions). */
export function ReelOptionsSheet({
  reel,
  open,
  onOpenChange,
}: {
  reel: Reel | null
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const a = useReelOptionActions(reel, 'mobile')
  if (!reel) return null

  const card = (value: Interest, icon: ReactNode, title: string, sub: string) => {
    const on = a.interest === value
    return (
      <button
        type="button"
        aria-pressed={on}
        onClick={() => a.mark(value)}
        className={cn(
          'flex min-h-[104px] flex-col items-start justify-between rounded-[18px] p-3.5 text-left',
          on
            ? 'border-2 border-ink bg-lime text-ink'
            : 'border-[1.5px] border-border bg-bg text-fg',
        )}
      >
        {icon}
        <span className="flex flex-col gap-0.5">
          <span className="text-[15px] font-semibold">{title}</span>
          <span className={cn('text-xs', on ? 'text-[#3A3A44]' : 'text-muted')}>{sub}</span>
        </span>
      </button>
    )
  }

  const row = 'flex min-h-[52px] items-center gap-3.5 px-4 text-left text-[15px] text-fg'

  return (
    <Sheet open={open} onOpenChange={onOpenChange} label="Reel options" className="gap-4 px-4">
      <div className="flex items-center gap-3 px-1">
        <span
          className="relative h-16 w-11 flex-none overflow-hidden rounded-[10px]"
          style={{ background: reel.art.bg }}
        >
          <span
            className="absolute top-3 right-1.5 size-[22px] rounded-full"
            style={{ background: reel.art.sun }}
          />
        </span>
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="text-[15px] font-semibold">@{reel.author.username}</span>
          <span className="truncate text-[13px] text-muted">{reel.caption}</span>
        </div>
      </div>

      <p className="m-0 px-1 font-display text-lg font-bold">Tune your For you feed</p>
      <div className="grid grid-cols-2 gap-2.5">
        {card('more', <ThumbUpIcon />, 'Interested', 'More like this')}
        {card('less', <BanIcon />, 'Not interested', 'Show fewer like this')}
      </div>

      <div className="flex flex-col overflow-hidden rounded-[18px] bg-bg">
        <button
          type="button"
          onClick={() => reactions.toggleSave(reel.id)}
          className={cn(row, 'border-b border-border-soft')}
        >
          <BookmarkIcon size={20} filled={a.saved} />
          {a.saved ? 'Saved' : 'Save reel'}
        </button>
        <button
          type="button"
          onClick={a.copyLink}
          className={cn(row, 'border-b border-border-soft')}
        >
          <LinkIcon size={20} />
          Copy link
        </button>
        <button
          type="button"
          onClick={() => {
            a.hideAuthor()
            onOpenChange(false)
          }}
          className={cn(row, 'border-b border-border-soft')}
        >
          <HideUserIcon size={20} />
          Hide reels from @{reel.author.username}
        </button>
        <button
          type="button"
          onClick={() => {
            a.report()
            onOpenChange(false)
          }}
          className={cn(row, 'text-danger')}
        >
          <FlagIcon size={20} className="text-alert" />
          Report
        </button>
      </div>

      <SheetClose asChild>
        <Button size="lg">Done</Button>
      </SheetClose>
    </Sheet>
  )
}

/** Web: popover menu next to the "more" button (design: WebFeed). */
export function ReelOptionsMenu({ reel }: { reel: Reel | null }) {
  const a = useReelOptionActions(reel, 'web')
  const item =
    'flex min-h-[52px] cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-left text-fg outline-none data-[highlighted]:bg-line'
  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          aria-label="More options"
          className="flex size-[52px] items-center justify-center rounded-full border border-chip-border bg-chip text-chip-fg"
        >
          <MoreIcon size={22} />
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          side="left"
          align="end"
          sideOffset={12}
          aria-label="Reel options"
          className="z-30 flex w-[260px] flex-col rounded-[18px] border border-line bg-surface p-2 text-fg shadow-[0_12px_32px_rgba(0,0,0,0.25)] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
        >
          <DropdownMenu.Item className={item} onSelect={() => a.mark('more')}>
            <span className="flex size-8 flex-none items-center justify-center rounded-[10px] bg-lime text-ink">
              <ThumbUpIcon size={18} />
            </span>
            <span className="flex flex-col">
              <span className="text-sm font-semibold">Interested</span>
              <span className="text-xs text-muted">More like this</span>
            </span>
          </DropdownMenu.Item>
          <DropdownMenu.Item className={item} onSelect={() => a.mark('less')}>
            <span className="flex size-8 flex-none items-center justify-center rounded-[10px] bg-line text-fg">
              <BanIcon size={18} />
            </span>
            <span className="flex flex-col">
              <span className="text-sm font-semibold">Not interested</span>
              <span className="text-xs text-muted">Show fewer like this</span>
            </span>
          </DropdownMenu.Item>
          <DropdownMenu.Separator className="mx-2 my-1 h-px bg-line" />
          <DropdownMenu.Item
            className="flex min-h-11 cursor-pointer items-center rounded-xl px-3 text-sm text-fg outline-none data-[highlighted]:bg-line"
            onSelect={a.copyLink}
          >
            Copy link
          </DropdownMenu.Item>
          <DropdownMenu.Item
            className="flex min-h-11 cursor-pointer items-center rounded-xl px-3 text-sm text-fg outline-none data-[highlighted]:bg-line"
            onSelect={a.hideAuthor}
          >
            Hide reels from @{reel?.author.username}
          </DropdownMenu.Item>
          <DropdownMenu.Item
            className="flex min-h-11 cursor-pointer items-center rounded-xl px-3 text-sm text-danger outline-none data-[highlighted]:bg-line"
            onSelect={a.report}
          >
            Report
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}
