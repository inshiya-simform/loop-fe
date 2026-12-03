import { useRef, useState, type DragEvent } from 'react'
import { Link } from 'react-router'

import { UploadIcon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { showToast } from '@/components/ui/toast'
import { paths } from '@/config/paths'

import { useUpload } from '../upload-context'
import { ACCEPT, formatDuration, isTooLong } from '../upload-utils'
import { ClipPreview } from './clip-preview'
import { UploadFailedCard } from './upload-failed-card'
import { CaptionCounter, CaptionField, HashtagChips, VisibilityPicker } from './upload-fields'

export function WebUpload() {
  const { selected, addFiles, post, status, progress, allowSharing, setAllowSharing } = useUpload()
  const fileRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const busy = status === 'uploading' || status === 'processing' || status === 'sharing'

  const take = async (files: FileList | null) => {
    if (!files?.length) return
    const added = await addFiles(files)
    if (added.length && added.every(isTooLong)) {
      showToast('That video is over 60 seconds or 200 MB. Pick a shorter one.', {
        placement: 'web',
      })
    } else if (!added.length) {
      showToast('Choose an MP4 or MOV video.', { placement: 'web' })
    }
  }

  const onDrop = (e: DragEvent) => {
    e.preventDefault()
    setDragging(false)
    void take(e.dataTransfer.files)
  }

  const statusLabel =
    status === 'uploading'
      ? `Posting your reel… ${progress}%`
      : status === 'processing'
        ? 'Processing for playback…'
        : 'Sharing…'

  return (
    <main className="flex min-h-dvh min-w-0 flex-col gap-6 px-10 pt-8 pb-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="m-0 font-display text-[32px] font-bold tracking-[-1px]">New reel</h1>
          <p className="m-0 text-[15px] text-muted">
            Vertical video, up to 60 seconds. MP4 or MOV, max 200 MB.
          </p>
        </div>
        <Button asChild variant="outline" size="sm" className="px-4">
          <Link to={paths.home}>Cancel</Link>
        </Button>
      </div>

      {busy && (
        <div
          role="status"
          className="flex flex-wrap items-center gap-4 rounded-[18px] bg-panel px-[18px] py-4 text-white"
        >
          <span className="flex flex-[1_1_240px] flex-col gap-2">
            <span className="text-[15px] font-semibold">{statusLabel}</span>
            <span className="h-2 overflow-hidden rounded-full bg-[#2E2E36]">
              <span
                className="block h-2 rounded-full bg-lime transition-[width]"
                style={{ width: `${progress}%` }}
              />
            </span>
          </span>
          <Button asChild variant="outline" size="xs" className="h-10 border-0 px-4 text-sm">
            <Link to={paths.home}>Keep browsing</Link>
          </Button>
        </div>
      )}
      <UploadFailedCard />

      <div className="flex flex-wrap items-start gap-8">
        <div className="flex min-w-[260px] flex-[0_1_320px] flex-col gap-3">
          {selected ? (
            <>
              <ClipPreview
                clip={selected}
                className="aspect-[9/16] w-full rounded-3xl"
                playSize={64}
                label={`${formatDuration(selected.duration)} · ${selected.file.name}`}
              />
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1" disabled={busy}>
                  Edit cover
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  disabled={busy}
                  onClick={() => fileRef.current?.click()}
                >
                  Replace video
                </Button>
              </div>
            </>
          ) : (
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault()
                setDragging(true)
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
              className={`flex aspect-[9/16] w-full flex-col items-center justify-center gap-3.5 rounded-3xl border-2 border-dashed bg-surface p-6 text-center text-fg ${dragging ? 'border-fg' : 'border-border-strong'}`}
            >
              <span className="flex size-16 items-center justify-center rounded-[20px] bg-lime text-ink">
                <UploadIcon size={28} />
              </span>
              <span className="font-display text-xl font-bold">Drag a video here</span>
              <span className="text-sm text-muted">or click to choose a file</span>
            </button>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            post()
          }}
          className="flex max-w-[640px] flex-[1_1_380px] flex-col gap-6"
        >
          <div className="flex flex-col gap-1.5">
            <CaptionField id="wu-cap" size="web" />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <HashtagChips size="web" />
              <CaptionCounter />
            </div>
          </div>

          <VisibilityPicker layout="cards" />

          <label className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border-[1.5px] border-border-soft bg-surface px-4 py-3.5">
            <span className="flex flex-col gap-0.5">
              <span className="text-[15px] font-semibold">Allow sharing</span>
              <span className="text-[13px] text-muted">Friends can send this reel to others</span>
            </span>
            <input
              type="checkbox"
              checked={allowSharing}
              onChange={(e) => setAllowSharing(e.target.checked)}
              className="m-0 h-6 w-11 accent-[var(--text)]"
            />
          </label>

          <div className="flex flex-wrap gap-2.5">
            <Button
              variant="outline"
              size="lg"
              className="px-[22px]"
              onClick={() => showToast('Draft saved', { placement: 'web' })}
            >
              Save draft
            </Button>
            <Button
              type="submit"
              size="lg"
              className="flex-[1_1_200px] text-base"
              disabled={!selected || busy}
            >
              Post reel
            </Button>
          </div>
        </form>
      </div>

      <input
        ref={fileRef}
        type="file"
        accept={ACCEPT}
        hidden
        onChange={(e) => {
          void take(e.target.files)
          e.target.value = ''
        }}
      />
    </main>
  )
}
