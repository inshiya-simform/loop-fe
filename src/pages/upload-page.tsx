import { cn } from 'cn'
import { useRef, type ChangeEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'

import { MobileScreen } from '@/components/layout/app-shell'
import {
  ArrowRightIcon,
  CameraIcon,
  CheckIcon,
  ChevronDownIcon,
  CloseIcon,
  PlusIcon,
} from '@/components/icons'
import { Button, IconButton } from '@/components/ui/button'
import { showToast } from '@/components/ui/toast'
import { paths } from '@/config/paths'
import { ClipPreview } from '@/features/upload/components/clip-preview'
import { Steps } from '@/features/upload/components/steps'
import { WebUpload } from '@/features/upload/components/web-upload'
import { useUpload, type Clip } from '@/features/upload/upload-context'
import { ACCEPT, formatDuration, isTooLong } from '@/features/upload/upload-utils'
import { useIsDesktop } from '@/hooks/use-media-query'

export default function UploadPage() {
  return useIsDesktop() ? <WebUpload /> : <MobileUploadPick />
}

function MobileUploadPick() {
  const { clips, selected, select, addFiles, status } = useUpload()
  const navigate = useNavigate()
  const fileRef = useRef<HTMLInputElement>(null)
  const cameraRef = useRef<HTMLInputElement>(null)

  if (status === 'uploading' || status === 'processing' || status === 'sharing') {
    return <Navigate to={paths.uploadPosting} replace />
  }

  const onFiles = async (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return
    const added = await addFiles(e.target.files)
    e.target.value = ''
    if (added.length && added.every(isTooLong)) {
      showToast('That video is over 60 seconds. Pick a shorter one.')
    }
  }

  return (
    <MobileScreen>
      <header className="flex items-center justify-between px-4 pt-5 pb-3">
        <IconButton asChild aria-label="Close">
          <Link to={paths.home}>
            <CloseIcon size={18} />
          </Link>
        </IconButton>
        <h1 className="m-0 font-display text-lg font-bold">New reel</h1>
        <Steps step={1} />
      </header>

      <div className="flex justify-center px-0 pt-1 pb-4">
        {selected ? (
          <ClipPreview
            clip={selected}
            className="h-[338px] w-[190px] rounded-[20px]"
            label={formatDuration(selected.duration)}
          />
        ) : (
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="flex h-[338px] w-[190px] flex-col items-center justify-center gap-3 rounded-[20px] border-2 border-dashed border-border-strong bg-surface p-4 text-center"
          >
            <span className="flex size-14 items-center justify-center rounded-[18px] bg-lime text-ink">
              <PlusIcon size={24} />
            </span>
            <span className="font-display text-base font-bold">Choose a video</span>
            <span className="text-xs text-muted">Up to 60s · MP4 or MOV</span>
          </button>
        )}
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-3 rounded-t-3xl bg-surface px-4 pt-[18px]">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="flex h-9 items-center gap-1.5 text-base font-semibold text-fg"
          >
            Recents
            <ChevronDownIcon size={16} />
          </button>
          <span className="text-xs text-muted">Up to 60s · MP4 or MOV</span>
        </div>

        <div className="grid min-h-0 grid-cols-4 content-start gap-1.5 overflow-y-auto">
          {clips.map((clip) => (
            <ClipTile
              key={clip.id}
              clip={clip}
              selected={clip.id === selected?.id}
              onPick={() => select(clip.id)}
            />
          ))}
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            aria-label="Choose videos from your device"
            className="flex aspect-[3/4] items-center justify-center rounded-xl border-[1.5px] border-dashed border-border-strong text-muted"
          >
            <PlusIcon size={22} strokeWidth={2.2} />
          </button>
        </div>

        <div className="mt-auto flex gap-2.5 pt-3 pb-7">
          <IconButton
            aria-label="Record with camera"
            size="lg"
            className="size-[54px] border-border"
            onClick={() => cameraRef.current?.click()}
          >
            <CameraIcon size={22} />
          </IconButton>
          <Button
            size="xl"
            className="flex-1"
            disabled={!selected}
            onClick={() => navigate(paths.uploadDetails)}
          >
            Next
            <ArrowRightIcon size={18} />
          </Button>
        </div>
      </div>

      <input ref={fileRef} type="file" accept={ACCEPT} multiple hidden onChange={onFiles} />
      <input
        ref={cameraRef}
        type="file"
        accept="video/*"
        capture="user"
        hidden
        onChange={onFiles}
      />
    </MobileScreen>
  )
}

function ClipTile({
  clip,
  selected,
  onPick,
}: {
  clip: Clip
  selected: boolean
  onPick: () => void
}) {
  const tooLong = isTooLong(clip)
  const dur = formatDuration(clip.duration)
  return (
    <button
      type="button"
      onClick={onPick}
      disabled={tooLong}
      aria-pressed={selected}
      aria-label={`Video, ${dur}${tooLong ? ', too long' : ''}`}
      className={cn(
        'relative aspect-[3/4] overflow-hidden rounded-xl bg-[#23395B] p-0',
        selected && 'border-[3px] border-fg shadow-[inset_0_0_0_2px_#D4FF3A]',
      )}
    >
      <video
        src={`${clip.url}#t=0.1`}
        preload="metadata"
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      />
      <span className="absolute bottom-1.5 left-1.5 text-[11px] font-semibold text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.6)]">
        {dur}
      </span>
      {tooLong && (
        <span className="absolute inset-0 flex items-center justify-center bg-white/60 text-[11px] font-semibold text-[#3A3A44]">
          Too long
        </span>
      )}
      {selected && (
        <span className="absolute top-1.5 right-1.5 flex size-[22px] items-center justify-center rounded-full border-2 border-ink bg-lime text-ink">
          <CheckIcon size={11} strokeWidth={4} />
        </span>
      )}
    </button>
  )
}
