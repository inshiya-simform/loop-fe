import { cn } from 'cn'
import { Label, RadioGroup } from 'radix-ui'

import { FriendsIcon, GlobeIcon, LockIcon } from '@/components/icons'
import type { Visibility } from '@/features/reels/api/schema'

import { useUpload } from '../upload-context'
import { CAPTION_MAX, HASHTAG_SUGGESTIONS, VISIBILITY_OPTIONS } from '../upload-utils'

const ICONS: Record<Visibility, typeof GlobeIcon> = {
  public: GlobeIcon,
  friends: FriendsIcon,
  private: LockIcon,
}

function Radio({ on, size = 22 }: { on: boolean; size?: number }) {
  return (
    <span
      aria-hidden
      className="flex-none rounded-full bg-surface"
      style={{
        width: size,
        height: size,
        border: on
          ? `${size === 22 ? 7 : 6}px solid var(--text)`
          : '2px solid var(--border-strong)',
      }}
    />
  )
}

export { Radio }

/** "Who can watch": stacked rows on mobile, three cards on web. */
export function VisibilityPicker({ layout }: { layout: 'list' | 'cards' }) {
  const { visibility, setVisibility } = useUpload()
  const cards = layout === 'cards'
  return (
    <fieldset className="m-0 flex flex-col border-0 p-0">
      <legend className={cn('p-0 text-[13px] font-semibold text-fg-2', cards ? 'mb-2.5' : 'mb-2')}>
        Who can watch
      </legend>
      <RadioGroup.Root
        value={visibility}
        onValueChange={(v) => setVisibility(v as Visibility)}
        className={cn(
          cards
            ? 'grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-2.5'
            : 'flex flex-col gap-2',
        )}
      >
        {VISIBILITY_OPTIONS.map((o) => {
          const on = visibility === o.id
          const Icon = ICONS[o.id]
          const icon = (
            <span
              className={cn(
                'flex size-10 flex-none items-center justify-center rounded-xl text-fg',
                on ? 'bg-lime text-ink' : 'bg-bg',
              )}
            >
              <Icon size={20} />
            </span>
          )
          return (
            <RadioGroup.Item
              key={o.id}
              value={o.id}
              className={cn(
                'flex rounded-2xl bg-surface text-left text-fg',
                cards
                  ? 'min-h-[140px] flex-col items-start gap-2 rounded-[18px] p-3.5'
                  : 'min-h-[68px] items-center gap-3 px-3.5 py-3',
                on ? 'border-2 border-fg' : 'border-[1.5px] border-border-soft',
              )}
            >
              {cards ? (
                <>
                  <span className="flex w-full items-center justify-between">
                    {icon}
                    <Radio on={on} />
                  </span>
                  <span className="text-[15px] font-semibold">{o.title}</span>
                  <span className="text-[13px] leading-[1.4] text-muted">{o.desc}</span>
                </>
              ) : (
                <>
                  {icon}
                  <span className="flex flex-1 flex-col gap-0.5">
                    <span className="text-[15px] font-semibold">{o.title}</span>
                    <span className="text-[13px] text-muted">{o.desc}</span>
                  </span>
                  <Radio on={on} />
                </>
              )}
            </RadioGroup.Item>
          )
        })}
      </RadioGroup.Root>
    </fieldset>
  )
}

export function HashtagChips({ size }: { size: 'mobile' | 'web' }) {
  const { caption, setCaption } = useUpload()
  return (
    <div className={cn('flex flex-wrap', size === 'mobile' ? 'gap-2' : 'gap-1.5')}>
      {HASHTAG_SUGGESTIONS.map((tag) => {
        const used = caption.split(/\s+/).includes(tag)
        return (
          <button
            key={tag}
            type="button"
            aria-pressed={used}
            onClick={() =>
              setCaption(
                used
                  ? caption.replace(new RegExp(`\\s?${tag}(?=\\s|$)`), '')
                  : `${caption.trimEnd()} ${tag}`.trim(),
              )
            }
            className={cn(
              'rounded-full border-[1.5px] font-semibold',
              size === 'mobile' ? 'px-3 py-2 text-[13px]' : 'px-2.5 py-1.5 text-xs',
              used ? 'border-fg bg-surface-2' : 'border-border-soft bg-surface',
            )}
          >
            {tag}
          </button>
        )
      })}
    </div>
  )
}

export function CaptionField({ id, size }: { id: string; size: 'mobile' | 'web' }) {
  const { caption, setCaption } = useUpload()
  const mobile = size === 'mobile'
  return (
    <>
      <Label.Root htmlFor={id} className="text-[13px] font-semibold text-fg-2">
        Caption
      </Label.Root>
      <textarea
        id={id}
        rows={mobile ? undefined : 4}
        maxLength={CAPTION_MAX}
        placeholder="Say something about your reel…"
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        className={cn(
          'border-[1.5px] border-border bg-surface text-[15px] text-fg outline-none placeholder:text-placeholder focus:border-fg',
          mobile
            ? 'flex-1 resize-none rounded-[14px] px-3.5 py-3 leading-[1.45]'
            : 'resize-y rounded-2xl px-4 py-3.5 leading-normal',
        )}
      />
    </>
  )
}

export function CaptionCounter() {
  const { caption } = useUpload()
  return (
    <span className="text-xs text-muted-2">
      {caption.length} / {CAPTION_MAX}
    </span>
  )
}
