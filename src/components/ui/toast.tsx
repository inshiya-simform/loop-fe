import { toast } from 'react-toastify'

import { CheckIcon } from '@/components/icons'

type ToastOptions = {
  onUndo?: () => void
  /** mobile: dark bar at the top (design: ReelOptions). web: surface pill at the bottom. */
  placement?: 'mobile' | 'web'
}

export function showToast(message: string, { onUndo, placement = 'mobile' }: ToastOptions = {}) {
  const mobile = placement === 'mobile'
  return toast(
    ({ closeToast }) => (
      <div
        role="status"
        className={
          mobile
            ? 'flex w-full items-center gap-2.5 rounded-2xl bg-panel px-3.5 py-3 text-sm text-white'
            : 'flex items-center gap-3 rounded-2xl bg-surface px-4 py-3 text-sm text-fg shadow-[0_12px_32px_rgba(0,0,0,0.3)]'
        }
      >
        <span className="flex size-6 flex-none items-center justify-center rounded-full bg-lime text-ink">
          <CheckIcon size={14} />
        </span>
        <span className="flex-1">{message}</span>
        {onUndo && (
          <button
            type="button"
            onClick={() => {
              onUndo()
              closeToast()
            }}
            className={
              mobile ? 'h-8 font-semibold text-lime' : 'h-8 px-2.5 font-semibold text-fg underline'
            }
          >
            Undo
          </button>
        )}
      </div>
    ),
    {
      position: mobile ? 'top-center' : 'bottom-center',
      icon: false,
      closeButton: false,
      hideProgressBar: true,
      autoClose: 3000,
      className: 'loop-toast',
    },
  )
}
