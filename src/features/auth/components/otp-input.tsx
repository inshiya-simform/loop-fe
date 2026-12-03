import { cn } from 'cn'
import { useRef, useState } from 'react'

type OtpInputProps = {
  value: string
  onChange: (value: string) => void
  error?: boolean
  length?: number
  size?: 'mobile' | 'web'
}

export function OtpInput({ value, onChange, error, length = 6, size = 'mobile' }: OtpInputProps) {
  const refs = useRef<(HTMLInputElement | null)[]>([])
  const [focused, setFocused] = useState<number | null>(null)
  const digits = Array.from({ length }, (_, i) => value[i] ?? '')

  const focus = (i: number) => refs.current[Math.max(0, Math.min(length - 1, i))]?.focus()

  const setAt = (i: number, d: string) => {
    const next = digits.slice()
    next[i] = d
    onChange(next.join('').slice(0, length))
  }

  return (
    <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
      <legend className="sr-only">One-time code</legend>
      <div className={cn('grid grid-cols-6', size === 'mobile' ? 'gap-2' : 'gap-2.5')}>
        {digits.map((d, i) => {
          const isFocus = focused === i
          return (
            <input
              key={i}
              ref={(el) => {
                refs.current[i] = el
              }}
              aria-label={`Digit ${i + 1}`}
              aria-invalid={error || undefined}
              value={d}
              inputMode="numeric"
              autoComplete={i === 0 ? 'one-time-code' : 'off'}
              onFocus={(e) => {
                setFocused(i)
                e.currentTarget.select()
              }}
              onBlur={() => setFocused(null)}
              onChange={(e) => {
                const typed = (e.nativeEvent as InputEvent).data
                const raw =
                  typed && typed.length === 1 && /\d/.test(typed)
                    ? typed
                    : e.target.value.replace(/\D/g, '')
                if (raw.length > 1) {
                  // Pasted or autofilled several digits.
                  const merged = (value.slice(0, i) + raw).slice(0, length)
                  onChange(merged)
                  focus(merged.length)
                  return
                }
                setAt(i, raw)
                if (raw) focus(i + 1)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Backspace' && !d) {
                  e.preventDefault()
                  setAt(i - 1, '')
                  focus(i - 1)
                } else if (e.key === 'ArrowLeft') focus(i - 1)
                else if (e.key === 'ArrowRight') focus(i + 1)
              }}
              className={cn(
                'w-full rounded-[14px] bg-surface p-0 text-center font-display font-bold text-fg outline-none',
                size === 'mobile' ? 'h-14 text-2xl' : 'h-[60px] text-[26px]',
                error
                  ? 'border-[1.5px] border-danger'
                  : isFocus
                    ? 'border-2 border-fg shadow-[0_0_0_4px_#D4FF3A]'
                    : d
                      ? 'border-[1.5px] border-fg'
                      : 'border-[1.5px] border-border',
              )}
            />
          )
        })}
      </div>
    </fieldset>
  )
}
