import { cn } from 'cn'

/** Two-step indicator in the mobile upload header. */
export function Steps({ step }: { step: 1 | 2 }) {
  return (
    <div aria-label={`Step ${step} of 2`} className="flex gap-1">
      <span className="h-1 w-5 rounded-full bg-fg" />
      <span className={cn('h-1 w-5 rounded-full', step === 2 ? 'bg-fg' : 'bg-border')} />
    </div>
  )
}
