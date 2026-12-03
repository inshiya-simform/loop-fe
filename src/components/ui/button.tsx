import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { Slot } from 'radix-ui'

const buttonVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap no-underline transition-[opacity,background-color,box-shadow] outline-none select-none disabled:pointer-events-none disabled:opacity-40 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-on-primary hover:opacity-90',
        outline: 'border-[1.5px] border-border bg-surface text-fg hover:bg-surface-2',
        'outline-strong': 'border-[1.5px] border-fg bg-surface text-fg hover:bg-surface-2',
        lime: 'bg-lime text-ink hover:opacity-90',
        danger: 'bg-alert text-white hover:opacity-90',
        panel: 'border-[1.5px] border-fg bg-panel text-white hover:opacity-90',
        ghost: 'text-fg hover:bg-surface-2',
      },
      size: {
        xl: 'h-[54px] px-6 text-base',
        lg: 'h-[52px] px-6 text-[15px]',
        md: 'h-12 px-5 text-[15px]',
        sm: 'h-11 px-[18px] text-sm',
        xs: 'h-10 px-3.5 text-[13px]',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'lg',
    },
  },
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  type,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : 'button'

  return (
    <Comp
      data-slot="button"
      type={asChild ? undefined : (type ?? 'button')}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

const iconButtonVariants = cva(
  'inline-flex shrink-0 items-center justify-center rounded-full transition-colors outline-none disabled:pointer-events-none disabled:opacity-35 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        surface: 'border-[1.5px] border-border-soft bg-surface text-fg hover:bg-surface-2',
        soft: 'bg-bg text-fg hover:bg-surface-2',
        line: 'bg-line text-fg hover:bg-border-soft',
        chip: 'border border-chip-border bg-chip text-chip-fg',
        scrim: 'bg-black/30 text-white hover:bg-black/40',
        'scrim-strong': 'bg-black/35 text-white hover:bg-black/45',
        panel: 'bg-panel-2 text-white hover:opacity-90',
        glass: 'bg-white/14 text-white hover:bg-white/20',
      },
      size: {
        sm: 'size-10',
        md: 'size-11',
        lg: 'size-12',
        xl: 'size-[52px]',
      },
    },
    defaultVariants: { variant: 'surface', size: 'md' },
  },
)

function IconButton({
  className,
  variant,
  size,
  asChild = false,
  type,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof iconButtonVariants> & { asChild?: boolean; 'aria-label': string }) {
  const Comp = asChild ? Slot.Root : 'button'
  return (
    <Comp
      data-slot="icon-button"
      type={asChild ? undefined : (type ?? 'button')}
      className={cn(iconButtonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants, IconButton, iconButtonVariants }
