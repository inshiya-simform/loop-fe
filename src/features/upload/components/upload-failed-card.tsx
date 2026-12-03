import { AlertCircleIcon } from '@/components/icons'
import { Button } from '@/components/ui/button'

import { useUpload } from '../upload-context'

/** Shown wherever you are when a posting upload fails (design: Error → "Upload failed"). */
export function UploadFailedCard({ className = '' }: { className?: string }) {
  const { status, progress, retry } = useUpload()
  if (status !== 'failed') return null
  return (
    <div
      role="alert"
      className={`flex items-center gap-3 rounded-[18px] bg-surface p-3 text-fg shadow-[0_6px_20px_rgba(0,0,0,0.12)] ${className}`}
    >
      <span className="relative h-14 w-10 flex-none overflow-hidden rounded-[10px] bg-[#1F4A3F]">
        <span className="absolute inset-0 flex items-center justify-center bg-black/35 text-white">
          <AlertCircleIcon size={18} strokeWidth={2.4} />
        </span>
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-sm font-semibold">Upload failed</span>
        <span className="text-[13px] text-muted">
          Lost connection at {progress}%. Your caption is saved.
        </span>
      </span>
      <Button size="xs" onClick={retry}>
        Retry
      </Button>
    </div>
  )
}
