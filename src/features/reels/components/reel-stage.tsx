import { useState } from 'react'

import { HEART_PATH } from '@/components/icons'

import type { Reel } from '../api/schema'
import { useDoubleTapLike } from '../hooks/use-feed'
import { ReelArt } from './reel-art'
import { ReelPlayer } from './reel-player'
import { ReelLoadError } from './stage-states'

type ReelStageProps = {
  reel: Reel
  /** this reel is the one in view */
  active: boolean
  /** mount the player (current reel and its neighbours) */
  mounted: boolean
  muted: boolean
  onProgress?: (fraction: number) => void
}

/**
 * The video surface: placeholder art, the HLS player, double-tap-to-like and the
 * "didn't load" state. Overlays (tabs, actions, caption) are positioned by the caller.
 */
export function ReelStage({ reel, active, mounted, muted, onProgress }: ReelStageProps) {
  const [attempt, setAttempt] = useState(0)
  const [failed, setFailed] = useState(false)
  const [playing, setPlaying] = useState(false)
  const { onTap, burst } = useDoubleTapLike(reel.id)

  if (failed) {
    return (
      <div className="absolute inset-0 flex flex-col bg-stage">
        <ReelLoadError
          onRetry={() => {
            setFailed(false)
            setPlaying(false)
            setAttempt((n) => n + 1)
          }}
        />
      </div>
    )
  }

  return (
    <>
      <ReelArt
        art={reel.art}
        className={playing ? 'opacity-0 transition-opacity duration-300' : ''}
      />
      {mounted && (
        <ReelPlayer
          src={reel.src}
          poster={reel.poster}
          active={active}
          muted={muted}
          attempt={attempt}
          onProgress={onProgress}
          onPlaying={() => setPlaying(true)}
          onError={() => setFailed(true)}
        />
      )}
      {/* Keeps the caption and actions readable over bright footage. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-black/55 to-transparent"
      />
      <button
        type="button"
        onClick={onTap}
        aria-label="Video. Double-tap to like"
        className="absolute inset-0 border-0 bg-transparent p-0"
      />
      {burst > 0 && (
        <svg
          key={burst}
          className="pointer-events-none absolute top-[40%] left-1/2 -ml-[60px] animate-pop text-heart"
          width="120"
          height="120"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d={HEART_PATH} fill="currentColor" />
        </svg>
      )}
    </>
  )
}

export function ProgressBar({ value, className = '' }: { value: number; className?: string }) {
  return (
    <div aria-hidden className={`absolute h-[3px] rounded-[3px] bg-white/25 ${className}`}>
      <div
        className="h-[3px] rounded-[3px] bg-white"
        style={{ width: `${Math.round(value * 100)}%` }}
      />
    </div>
  )
}
