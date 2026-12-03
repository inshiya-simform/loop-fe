import { cn } from 'cn'
import { Navigate, useNavigate } from 'react-router'

import { MobileScreen } from '@/components/layout/app-shell'
import { CheckIcon, FriendsIcon, GlobeIcon, LockIcon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { paths } from '@/config/paths'
import { UploadFailedCard } from '@/features/upload/components/upload-failed-card'
import { useUpload, type UploadStatus } from '@/features/upload/upload-context'
import { useIsDesktop } from '@/hooks/use-media-query'

const ORDER: UploadStatus[] = ['uploading', 'processing', 'sharing', 'done']

const STEPS = [
  { at: 'uploading', label: 'Uploading video' },
  { at: 'processing', label: 'Processing for playback' },
  { at: 'sharing', label: 'Sharing with friends' },
] as const

export default function UploadProgressPage() {
  const desktop = useIsDesktop()
  const { selected, status, progress, visibility } = useUpload()
  const navigate = useNavigate()

  if (desktop) return <Navigate to={paths.upload} replace />
  if (status === 'done') return <Navigate to={`${paths.home}?tab=mine`} replace />
  if (!selected || status === 'idle') return <Navigate to={paths.upload} replace />

  const current = ORDER.indexOf(status === 'failed' ? 'uploading' : status)
  const mb = (selected.file.size / (1024 * 1024)).toFixed(1)
  const sentMb = ((selected.file.size * progress) / 100 / (1024 * 1024)).toFixed(1)
  const VisIcon = { public: GlobeIcon, friends: FriendsIcon, private: LockIcon }[visibility]
  const visLabel = { public: 'Public', friends: 'Friends', private: 'Private' }[visibility]
  const shareLabel =
    visibility === 'private'
      ? 'Adding to My reels'
      : visibility === 'public'
        ? 'Sharing to For you'
        : 'Sharing with friends'

  return (
    <MobileScreen className="items-center gap-7 bg-bg px-6 pt-[72px] pb-8 text-fg">
      <div className="relative h-80 w-[180px] flex-none">
        <div className="absolute inset-0 -rotate-3 overflow-hidden rounded-[22px] bg-[#1F4A3F]">
          <video
            src={`${selected.url}#t=0.1`}
            preload="metadata"
            muted
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute inset-x-0 bottom-0 h-[110px] bg-black opacity-25" />
        </div>
        <span className="absolute -right-3.5 bottom-6 flex items-center gap-1.5 rounded-full bg-primary px-3 py-2 text-xs font-semibold text-on-primary">
          <VisIcon size={14} className="text-lime" />
          {visLabel}
        </span>
      </div>

      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="m-0 font-display text-[28px] font-bold tracking-[-0.5px]">
          {status === 'failed' ? 'Upload paused' : 'Posting your reel'}
        </h1>
        <p className="m-0 max-w-[290px] text-[15px] leading-normal text-muted">
          Keep browsing. We’ll let you know the moment it’s live.
        </p>
      </div>

      <div
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Upload progress"
        className="flex w-full flex-col gap-2"
      >
        <div className="h-2.5 overflow-hidden rounded-full bg-border-soft">
          <div
            className="relative h-2.5 rounded-full bg-fg transition-[width]"
            style={{ width: `${progress}%` }}
          >
            <span className="absolute top-0.5 right-0.5 size-1.5 rounded-full bg-lime" />
          </div>
        </div>
        <div className="flex justify-between text-[13px] text-muted tabular-nums">
          <span>
            {sentMb} of {mb} MB
          </span>
          <span className="font-semibold text-fg">{progress}%</span>
        </div>
      </div>

      <ol className="m-0 flex w-full list-none flex-col gap-3.5 rounded-[18px] bg-surface p-4">
        {STEPS.map((step, i) => {
          const at = ORDER.indexOf(step.at)
          const done = current > at
          const running = current === at && status !== 'failed'
          return (
            <li
              key={step.at}
              className={cn(
                'flex items-center gap-3 text-[15px]',
                running && 'font-semibold',
                !done && !running && 'text-muted-2',
              )}
            >
              {done ? (
                <span className="flex size-[26px] items-center justify-center rounded-full bg-lime text-ink">
                  <CheckIcon size={14} />
                </span>
              ) : running ? (
                <span className="size-[26px] animate-spin rounded-full border-[3px] border-border-soft border-t-fg" />
              ) : (
                <span className="size-[26px] rounded-full border-2 border-border" />
              )}
              {i === 2 ? shareLabel : step.label}
            </li>
          )
        })}
      </ol>

      <UploadFailedCard className="w-full" />

      <Button
        variant="outline-strong"
        size="xl"
        className="mt-auto w-full"
        onClick={() => navigate(paths.home)}
      >
        Back to feed
      </Button>
    </MobileScreen>
  )
}
