import { cn } from 'cn'

import { LogoMark } from '@/components/icons'

type LogoProps = {
  /** lime tile with ink mark, or panel tile with lime mark */
  tile?: 'lime' | 'panel'
  size?: 'md' | 'sm'
  className?: string
  wordmarkClassName?: string
}

export function Logo({ tile = 'lime', size = 'md', className, wordmarkClassName }: LogoProps) {
  const md = size === 'md'
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <span
        className={cn(
          'flex items-center justify-center',
          md ? 'size-10 rounded-xl' : 'size-9 rounded-[11px]',
          tile === 'lime' ? 'bg-lime text-ink' : 'bg-panel text-lime',
        )}
      >
        <LogoMark size={md ? 24 : 22} />
      </span>
      <span
        className={cn(
          'font-display font-bold tracking-[-0.5px]',
          md ? 'text-2xl' : 'text-[22px]',
          wordmarkClassName,
        )}
      >
        loop
      </span>
    </span>
  )
}
