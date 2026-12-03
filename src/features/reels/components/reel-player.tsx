import Hls from 'hls.js'
import { useEffect, useRef } from 'react'

type ReelPlayerProps = {
  src: string
  poster?: string
  active: boolean
  muted: boolean
  /** Reload the source when this changes (used by "Try again"). */
  attempt?: number
  onProgress?: (fraction: number) => void
  onError?: () => void
  onPlaying?: () => void
}

export function ReelPlayer({
  src,
  poster,
  active,
  muted,
  attempt = 0,
  onProgress,
  onError,
  onPlaying,
}: ReelPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const onErrorRef = useRef(onError)
  useEffect(() => {
    onErrorRef.current = onError
  })

  // Attach the source. Safari plays HLS natively; other browsers go through hls.js.
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const isHls = src.includes('.m3u8')
    if (!isHls || video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src
      return () => {
        video.removeAttribute('src')
        video.load()
      }
    }

    if (!Hls.isSupported()) {
      onErrorRef.current?.()
      return
    }

    const hls = new Hls({ capLevelToPlayerSize: true, maxBufferLength: 10 })
    hls.on(Hls.Events.ERROR, (_event, data) => {
      if (data.fatal) onErrorRef.current?.()
    })
    hls.loadSource(src)
    hls.attachMedia(video)
    return () => hls.destroy()
  }, [src, attempt])

  // Play only the reel that is in view.
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (active) {
      video.play().catch(() => {
        // Autoplay can be blocked until the user interacts; ignore.
      })
    } else {
      video.pause()
      video.currentTime = 0
    }
  }, [active, attempt])

  return (
    <video
      ref={videoRef}
      poster={poster}
      muted={muted}
      loop
      playsInline
      preload={active ? 'auto' : 'metadata'}
      onTimeUpdate={(e) => {
        const v = e.currentTarget
        if (v.duration) onProgress?.(v.currentTime / v.duration)
      }}
      onPlaying={onPlaying}
      onError={() => onErrorRef.current?.()}
      className="absolute inset-0 h-full w-full object-cover"
    />
  )
}
