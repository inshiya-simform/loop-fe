import { useQueryClient, type InfiniteData } from '@tanstack/react-query'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'

import { showToast } from '@/components/ui/toast'
import { env } from '@/config/env'
import { useAuth } from '@/features/auth/auth-context'
import type { ReelsPage, Visibility } from '@/features/reels/api/schema'
import { reelsKey } from '@/features/reels/hooks/use-reels'
import { http } from '@/lib/http'

import { CAPTION_MAX, isTooLong } from './upload-utils'

export type Clip = {
  id: string
  file: File
  url: string
  /** seconds; NaN until metadata loads */
  duration: number
}

export type UploadStatus = 'idle' | 'uploading' | 'processing' | 'sharing' | 'done' | 'failed'

type UploadContextValue = {
  clips: Clip[]
  selected: Clip | null
  caption: string
  visibility: Visibility
  allowSharing: boolean
  status: UploadStatus
  progress: number
  addFiles: (files: FileList | File[]) => Promise<Clip[]>
  select: (id: string) => void
  setCaption: (caption: string) => void
  setVisibility: (v: Visibility) => void
  setAllowSharing: (v: boolean) => void
  post: () => void
  retry: () => void
  reset: () => void
}

const UploadContext = createContext<UploadContextValue | null>(null)

function readDuration(url: string) {
  return new Promise<number>((resolve) => {
    const v = document.createElement('video')
    v.preload = 'metadata'
    v.onloadedmetadata = () => resolve(v.duration)
    v.onerror = () => resolve(NaN)
    v.src = url
  })
}

export function UploadProvider({ children }: { children: ReactNode }) {
  const qc = useQueryClient()
  const { user } = useAuth()
  const [clips, setClips] = useState<Clip[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [caption, setCaption] = useState('')
  const [visibility, setVisibility] = useState<Visibility>('friends')
  const [allowSharing, setAllowSharing] = useState(true)
  const [status, setStatus] = useState<UploadStatus>('idle')
  const [progress, setProgress] = useState(0)
  const timers = useRef<number[]>([])
  const abort = useRef<AbortController | null>(null)

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t))
    timers.current = []
  }
  useEffect(() => clearTimers, [])

  const selected = clips.find((c) => c.id === selectedId) ?? null

  const addFiles = useCallback(async (list: FileList | File[]) => {
    const files = Array.from(list).filter(
      (f) => f.type.startsWith('video/') || /\.(mp4|mov)$/i.test(f.name),
    )
    const added = await Promise.all(
      files.map(async (file) => {
        const url = URL.createObjectURL(file)
        return {
          id: `${file.name}-${file.lastModified}-${file.size}`,
          file,
          url,
          duration: await readDuration(url),
        }
      }),
    )
    setClips((prev) => {
      const known = new Set(prev.map((c) => c.id))
      return [...added.filter((c) => !known.has(c.id)), ...prev]
    })
    const firstOk = added.find((c) => !isTooLong(c))
    if (firstOk) setSelectedId(firstOk.id)
    return added
  }, [])

  const publish = useCallback(
    (clip: Clip) => {
      // Show the new reel at the top of "My reels".
      qc.setQueryData<InfiniteData<ReelsPage>>(reelsKey('mine'), (data) => {
        const reel = {
          id: `local-${clip.id}`,
          src: clip.url,
          caption,
          author: { username: user.username, initials: user.initials, color: user.color },
          likes: 0,
          visibility,
          art: { bg: '#1F4A3F', sun: '#F28482' },
        }
        if (!data) return data
        const [first, ...rest] = data.pages
        return { ...data, pages: [{ ...first, items: [reel, ...first.items] }, ...rest] }
      })
    },
    [qc, caption, visibility, user],
  )

  const reset = useCallback(() => {
    clearTimers()
    abort.current?.abort()
    setSelectedId(null)
    setCaption('')
    setVisibility('friends')
    setAllowSharing(true)
    setStatus('idle')
    setProgress(0)
  }, [])

  const finish = useCallback(
    (clip: Clip) => {
      setStatus('processing')
      timers.current.push(
        window.setTimeout(() => {
          setStatus('sharing')
          timers.current.push(
            window.setTimeout(() => {
              // Wherever the user is now: confirm, then clear the form once screens have seen 'done'.
              setStatus('done')
              publish(clip)
              const desktop = window.matchMedia('(min-width: 1024px)').matches
              showToast('Your reel is live.', { placement: desktop ? 'web' : 'mobile' })
              timers.current.push(window.setTimeout(reset, 50))
            }, 1200),
          )
        }, 1800),
      )
    },
    [publish, reset],
  )

  const run = useCallback(
    (clip: Clip, from: number) => {
      clearTimers()
      setStatus('uploading')
      setProgress(from)

      if (env.VITE_API_URL) {
        const form = new FormData()
        form.append('video', clip.file)
        form.append('caption', caption)
        form.append('visibility', visibility)
        form.append('allowSharing', String(allowSharing))
        abort.current = new AbortController()
        http
          .post('/reels', form, {
            signal: abort.current.signal,
            timeout: 0,
            onUploadProgress: (e) => e.total && setProgress(Math.round((e.loaded / e.total) * 100)),
          })
          .then(() => finish(clip))
          .catch(() => setStatus('failed'))
        return
      }

      // Mock upload: ~4s, fails if the connection drops.
      let pct = from
      const tick = () => {
        if (!navigator.onLine) {
          setStatus('failed')
          return
        }
        pct = Math.min(100, pct + 3 + Math.random() * 5)
        setProgress(Math.round(pct))
        if (pct >= 100) finish(clip)
        else timers.current.push(window.setTimeout(tick, 180))
      }
      timers.current.push(window.setTimeout(tick, 180))
    },
    [caption, visibility, allowSharing, finish],
  )

  const post = useCallback(() => {
    if (selected) run(selected, 0)
  }, [selected, run])

  const retry = useCallback(() => {
    if (selected) run(selected, env.VITE_API_URL ? 0 : progress)
  }, [selected, run, progress])

  const value = useMemo<UploadContextValue>(
    () => ({
      clips,
      selected,
      caption,
      visibility,
      allowSharing,
      status,
      progress,
      addFiles,
      select: setSelectedId,
      setCaption: (c) => setCaption(c.slice(0, CAPTION_MAX)),
      setVisibility,
      setAllowSharing,
      post,
      retry,
      reset,
    }),
    [
      clips,
      selected,
      caption,
      visibility,
      allowSharing,
      status,
      progress,
      addFiles,
      post,
      retry,
      reset,
    ],
  )

  return <UploadContext.Provider value={value}>{children}</UploadContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useUpload() {
  const ctx = useContext(UploadContext)
  if (!ctx) throw new Error('useUpload must be used inside UploadProvider')
  return ctx
}
