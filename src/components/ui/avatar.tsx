import { cn } from 'cn'
import type { CSSProperties } from 'react'

type AvatarProps = {
  initials: string
  color: string
  size?: number
  className?: string
  style?: CSSProperties
  label?: string
}

/** Initials on a pastel disc. Font size scales with the disc (design: 28→11, 36→14, 60→18 …). */
export function Avatar({ initials, color, size = 44, className, style, label }: AvatarProps) {
  const fontSize = Math.max(9, Math.round(size * 0.32))
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full font-bold text-ink',
        className,
      )}
      style={{ width: size, height: size, fontSize, background: color, ...style }}
    >
      {initials}
    </span>
  )
}

/** Two overlapping avatars for a blend pair. */
export function AvatarPair({
  a,
  b,
  size,
  overlap,
  ring,
  ringColor = 'var(--panel)',
}: {
  a: { initials: string; color: string }
  b: { initials: string; color: string }
  size: number
  overlap: number
  ring: number
  ringColor?: string
}) {
  const ringStyle =
    ring > 0 ? { border: `${ring}px solid ${ringColor}`, boxSizing: 'border-box' as const } : {}
  return (
    <span
      className="relative inline-block shrink-0 align-middle"
      style={{ width: size * 2 - overlap, height: size }}
    >
      <Avatar {...a} size={size} className="absolute top-0 left-0" style={ringStyle} />
      <Avatar
        {...b}
        size={size}
        className="absolute top-0"
        style={{ left: size - overlap, ...ringStyle }}
      />
    </span>
  )
}
