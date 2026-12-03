import { cn } from 'cn'

import { Avatar } from '@/components/ui/avatar'
import { Radio } from '@/features/upload/components/upload-fields'
import { Thumb } from '@/features/reels/components/reel-art'
import type { Person } from '@/features/friends/api'

import { SOURCE_BADGE, type BlendCandidate, type BlendReel } from '../api'

export type BlendFilter = 'all' | 'both' | 'you' | 'friend'

export function BlendFilters({
  value,
  onChange,
  friendName,
  total,
  size,
}: {
  value: BlendFilter
  onChange: (f: BlendFilter) => void
  friendName: string
  total: number
  size: 'mobile' | 'web'
}) {
  const web = size === 'web'
  const options: [BlendFilter, string][] = [
    ['all', web ? `All · ${total}` : 'All'],
    ['both', 'Both'],
    ['you', 'From you'],
    ['friend', `From ${friendName}`],
  ]
  return (
    <div
      role="tablist"
      aria-label="Filter blend"
      className={cn('flex gap-1.5', web ? 'flex-wrap' : 'no-scrollbar overflow-x-auto')}
    >
      {options.map(([id, label]) => (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={value === id}
          onClick={() => onChange(id)}
          className={cn(
            'rounded-full border-[1.5px] font-semibold whitespace-nowrap',
            web ? 'h-[38px] px-4 text-sm' : 'h-9 px-3.5 text-[13px]',
            value === id
              ? 'border-fg bg-panel text-white'
              : 'border-border-soft bg-surface text-fg-2',
          )}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

export function BlendReelCard({
  reel,
  me,
  friend,
  size,
}: {
  reel: BlendReel
  me: { initials: string; color: string }
  friend: Person
  size: 'mobile' | 'web'
}) {
  const badge = SOURCE_BADGE(reel.source, me, friend)
  const web = size === 'web'
  return (
    <Thumb
      art={reel.art}
      sunSize={web ? 60 : 56}
      sunRight={web ? 16 : 14}
      sunTop={web ? 40 : 22}
      shade={web ? '45%' : '90px'}
      shadeOpacity={0.3}
      className={cn('rounded-[18px]', web ? 'aspect-[3/4]' : 'h-[210px]')}
    >
      <span
        className={cn(
          'absolute flex h-[26px] items-center gap-1 rounded-full bg-white/92 pr-2 pl-[3px] text-[11px] font-semibold text-ink',
          web ? 'top-2.5 left-2.5' : 'top-2 left-2',
        )}
      >
        <Avatar initials={badge.initials} color={badge.color} size={20} className="text-[9px]" />
        {badge.label}
      </span>
      <span
        className={cn(
          'absolute leading-[1.3] font-semibold text-white',
          web ? 'right-3 bottom-3 left-3 text-sm' : 'right-2.5 bottom-2.5 left-2.5 text-[13px]',
        )}
      >
        {reel.title}
      </span>
    </Thumb>
  )
}

export function CandidateOption({
  candidate,
  taken,
  selected,
  onPick,
  size,
}: {
  candidate: BlendCandidate
  taken: boolean
  selected: boolean
  onPick: () => void
  size: 'mobile' | 'web'
}) {
  const web = size === 'web'
  return (
    <button
      type="button"
      onClick={onPick}
      disabled={taken}
      aria-pressed={selected}
      className={cn(
        'flex items-center gap-3 text-left',
        web ? 'min-h-[60px] rounded-[14px] px-2.5 py-2' : 'min-h-16 rounded-2xl px-3 py-2.5',
        taken
          ? 'cursor-not-allowed border-[1.5px] border-border-soft bg-transparent opacity-60'
          : selected
            ? cn('border-2 border-fg', web ? 'bg-bg' : 'bg-surface')
            : 'border-[1.5px] border-border-soft bg-surface',
      )}
    >
      <Avatar
        initials={candidate.initials}
        color={candidate.color}
        size={web ? 40 : 44}
        className={web ? 'text-[13px]' : 'text-sm'}
      />
      <span className="flex flex-1 flex-col gap-0.5">
        <span className={cn('font-semibold text-fg', web ? 'text-sm' : 'text-[15px]')}>
          {candidate.name}
        </span>
        <span className={cn('text-muted', web ? 'text-xs' : 'text-[13px]')}>
          {taken
            ? 'Already blended'
            : web
              ? candidate.interests
              : `Likes ${candidate.interests.toLowerCase()}`}
        </span>
      </span>
      {taken ? (
        <span
          aria-hidden
          className="flex-none rounded-full border-2 border-dashed border-border-strong"
          style={{ width: web ? 20 : 22, height: web ? 20 : 22 }}
        />
      ) : (
        <Radio on={selected} size={web ? 20 : 22} />
      )}
    </button>
  )
}
