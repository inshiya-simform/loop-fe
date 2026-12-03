import { cn } from 'cn'
import { Dialog, VisuallyHidden } from 'radix-ui'
import type { ReactNode } from 'react'

type SheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Accessible name of the dialog. Rendered only by the caller; here it is visually hidden. */
  label: string
  /** bottom: mobile bottom sheet with grabber. center: web modal. */
  variant?: 'bottom' | 'center'
  overlayClassName?: string
  className?: string
  children: ReactNode
}

export function Sheet({
  open,
  onOpenChange,
  label,
  variant = 'bottom',
  overlayClassName,
  className,
  children,
}: SheetProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay
          className={cn(
            'fixed inset-0 z-40 bg-[rgba(17,17,20,0.55)] data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0',
            overlayClassName,
          )}
        />
        <Dialog.Content
          aria-describedby={undefined}
          className={cn(
            'fixed z-50 flex flex-col bg-surface text-fg outline-none',
            variant === 'bottom'
              ? 'inset-x-0 bottom-0 mx-auto max-h-[92dvh] w-full max-w-[640px] overflow-y-auto rounded-t-[28px] pb-[max(28px,env(safe-area-inset-bottom))] data-[state=closed]:animate-out data-[state=closed]:slide-out-to-bottom data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom'
              : 'top-1/2 left-1/2 max-h-[90dvh] w-[calc(100%-48px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95',
            className,
          )}
        >
          <VisuallyHidden.Root asChild>
            <Dialog.Title>{label}</Dialog.Title>
          </VisuallyHidden.Root>
          {variant === 'bottom' && (
            <div
              aria-hidden
              className="mt-3 h-[5px] w-10 shrink-0 self-center rounded-full bg-border"
            />
          )}
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export const SheetClose = Dialog.Close
