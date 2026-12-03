import { Link, Navigate, useNavigate } from 'react-router'

import { MobileScreen } from '@/components/layout/app-shell'
import { BackIcon } from '@/components/icons'
import { Button, IconButton } from '@/components/ui/button'
import { paths } from '@/config/paths'
import { Steps } from '@/features/upload/components/steps'
import {
  CaptionCounter,
  CaptionField,
  HashtagChips,
  VisibilityPicker,
} from '@/features/upload/components/upload-fields'
import { useUpload } from '@/features/upload/upload-context'
import { useIsDesktop } from '@/hooks/use-media-query'

export default function UploadDetailsPage() {
  const desktop = useIsDesktop()
  const { selected, post } = useUpload()
  const navigate = useNavigate()

  if (desktop || !selected) return <Navigate to={paths.upload} replace />

  return (
    <MobileScreen>
      <header className="flex items-center justify-between px-4 pt-5 pb-3">
        <IconButton asChild aria-label="Back">
          <Link to={paths.upload}>
            <BackIcon size={20} />
          </Link>
        </IconButton>
        <h1 className="m-0 font-display text-lg font-bold">Details</h1>
        <Steps step={2} />
      </header>

      <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-4 pt-2">
        <div className="flex gap-3.5">
          <div className="relative h-[170px] w-24 flex-none overflow-hidden rounded-[14px] bg-[#1F4A3F]">
            <video
              src={`${selected.url}#t=0.1`}
              preload="metadata"
              muted
              playsInline
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute inset-x-0 bottom-0 bg-black/55 py-2 text-center text-[11px] font-semibold text-white">
              Edit cover
            </span>
          </div>
          <div className="flex flex-1 flex-col gap-1.5">
            <CaptionField id="up-cap" size="mobile" />
            <span className="self-end">
              <CaptionCounter />
            </span>
          </div>
        </div>

        <HashtagChips size="mobile" />
        <VisibilityPicker layout="list" />
      </div>

      <div className="px-4 pt-4 pb-7">
        <Button
          size="xl"
          className="w-full"
          onClick={() => {
            post()
            navigate(paths.uploadPosting, { replace: true })
          }}
        >
          Post reel
        </Button>
      </div>
    </MobileScreen>
  )
}
