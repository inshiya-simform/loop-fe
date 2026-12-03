import { cn } from 'cn'
import { Label } from 'radix-ui'
import type { ComponentProps, ReactNode } from 'react'

export const inputClass =
  'w-full min-w-0 rounded-[14px] border-[1.5px] border-border bg-surface px-4 text-base text-fg outline-none placeholder:text-placeholder focus:border-fg aria-[invalid=true]:border-danger'

type FieldProps = {
  id: string
  label: string
  error?: string
  /** Element shown on the right of the label row (e.g. "Forgot?") */
  aside?: ReactNode
  children: ReactNode
  className?: string
}

export function Field({ id, label, error, aside, children, className }: FieldProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <div className="flex items-baseline justify-between">
        <Label.Root htmlFor={id} className="text-[13px] font-semibold text-fg-2">
          {label}
        </Label.Root>
        {aside}
      </div>
      {children}
      {error && (
        <p id={`${id}-error`} className="m-0 text-[13px] text-danger">
          {error}
        </p>
      )}
    </div>
  )
}

export function TextInput({
  className,
  invalid,
  describedBy,
  ...props
}: ComponentProps<'input'> & { invalid?: boolean; describedBy?: string }) {
  return (
    <input
      aria-invalid={invalid || undefined}
      aria-describedby={invalid ? describedBy : undefined}
      className={cn(inputClass, className)}
      {...props}
    />
  )
}

/** Pill search field with a leading magnifier. */
export function SearchField({
  label,
  className,
  inputClassName,
  ...props
}: ComponentProps<'input'> & { label: string; inputClassName?: string }) {
  return (
    <label className={cn('relative flex items-center', className)}>
      <span className="sr-only">{label}</span>
      <svg
        className="pointer-events-none absolute left-3.5 text-muted-2"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-4-4" />
      </svg>
      <input
        type="search"
        className={cn(
          'h-12 w-full rounded-full bg-surface pr-4 pl-[42px] text-[15px] text-fg outline-none placeholder:text-placeholder [&::-webkit-search-cancel-button]:appearance-none',
          inputClassName,
        )}
        {...props}
      />
    </label>
  )
}
