import { cn } from 'cn'
import { useRef, useState } from 'react'

import { PlayIcon } from '@/components/icons'

import type { Clip } from '../upload-context'

/** Plays the chosen file inline; shows the big play button while paused. */
export function ClipPreview({
  clip,
  className,
  playSize = 56,
  label,
  children,
}: {
  clip: Clip
  className?: string
  playSize?: number
  label: string
  children?: React.ReactNode
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  return (
    <div className={cn('relative overflow-hidden bg-[#1F4A3F]', className)}>
      <video
        ref={ref}
        key={clip.url}
        src={`${clip.url}#t=0.1`}
        playsInline
        loop
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[35%] bg-black opacity-25" />
      <button
        type="button"
        aria-label={playing ? 'Pause preview' : 'Play preview'}
        onClick={() => {
          const v = ref.current
          if (!v) return
          if (v.paused) void v.play()
          else v.pause()
        }}
        className="absolute inset-0"
      >
        {!playing && (
          <span
            className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink"
            style={{ width: playSize, height: playSize }}
          >
            <PlayIcon size={playSize > 60 ? 24 : 22} />
          </span>
        )}
      </button>
      <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/55 px-2.5 py-1 text-xs font-semibold text-white tabular-nums">
        {label}
      </span>
      {children}
    </div>
  )
}
