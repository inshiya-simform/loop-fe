import { cn } from 'cn'
import { Link, Navigate, useNavigate } from 'react-router'

import { AlertCircleIcon, BackIcon, MailIcon } from '@/components/icons'
import { Button, IconButton } from '@/components/ui/button'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { paths } from '@/config/paths'
import { maskEmail, useAuth } from '@/features/auth/auth-context'
import { OtpInput } from '@/features/auth/components/otp-input'
import { WebAuthLayout } from '@/features/auth/components/web-auth-layout'
import { useVerifyForm } from '@/features/auth/use-auth-forms'
import { useIsDesktop } from '@/hooks/use-media-query'

export default function VerifyPage() {
  const { pending } = useAuth()
  const desktop = useIsDesktop()
  if (!pending) return <Navigate to={paths.signup} replace />
  return desktop ? <WebVerify email={pending.email} /> : <MobileVerify email={pending.email} />
}

function CodeError({ message }: { message: string }) {
  return (
    <p role="alert" className="m-0 flex items-center gap-1.5 text-[13px] text-danger">
      <AlertCircleIcon size={16} />
      {message}
    </p>
  )
}

function MobileVerify({ email }: { email: string }) {
  const f = useVerifyForm()
  return (
    <form
      noValidate
      onSubmit={f.submit}
      className="flex min-h-dvh flex-col gap-8 bg-bg px-6 pt-12 pb-8 text-fg"
    >
      <div className="flex items-center justify-between">
        <IconButton asChild aria-label="Back">
          <Link to={paths.signup}>
            <BackIcon size={20} />
          </Link>
        </IconButton>
        <ThemeToggle />
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex size-16 items-center justify-center rounded-[20px] bg-lime text-ink">
          <MailIcon size={30} />
        </div>
        <h1 className="m-0 font-display text-[32px] leading-[1.1] font-bold tracking-[-1px]">
          Verify your account
        </h1>
        <p className="m-0 text-[15px] leading-normal text-muted">
          Enter the 6-digit code we sent to{' '}
          <strong className="font-semibold text-fg">{maskEmail(email)}</strong>
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <OtpInput value={f.code} onChange={f.setCode} error={!!f.error} />
        {f.error && <CodeError message={f.error} />}
      </div>

      <div className="flex items-center justify-between text-sm text-muted">
        <span>Didn’t get it?</span>
        <span className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={f.resend}
            disabled={f.seconds > 0}
            className={cn(
              'font-semibold',
              f.seconds > 0 ? 'text-placeholder' : 'text-fg underline',
            )}
          >
            Resend code
          </button>
          {f.seconds > 0 && (
            <span className="rounded-full bg-surface-2 px-2.5 py-1 text-fg-2 tabular-nums">
              {f.timer}
            </span>
          )}
        </span>
      </div>

      <div className="mt-auto flex flex-col gap-3.5">
        <Button type="submit" size="xl" disabled={f.submitting}>
          Verify and continue
        </Button>
        <p className="m-0 text-center text-sm text-muted">
          Wrong email?{' '}
          <Link to={paths.signup} className="font-semibold text-fg underline hover:text-fg-2">
            Change it
          </Link>
        </p>
      </div>
    </form>
  )
}

function WebVerify({ email }: { email: string }) {
  const f = useVerifyForm()
  const navigate = useNavigate()
  return (
    <WebAuthLayout>
      <button
        type="button"
        onClick={() => navigate(paths.signup)}
        className="flex h-10 items-center gap-1 self-start rounded-full border-[1.5px] border-border-soft bg-surface pr-3.5 pl-2 text-sm font-semibold text-fg"
      >
        <BackIcon size={18} />
        Back
      </button>
      <div className="flex flex-col gap-3">
        <div className="flex size-14 items-center justify-center rounded-[18px] bg-lime text-ink">
          <MailIcon size={26} />
        </div>
        <h2 className="m-0 font-display text-[32px] font-bold tracking-[-1px]">
          Verify your account
        </h2>
        <p className="m-0 text-[15px] leading-normal text-muted">
          Enter the 6-digit code we sent to{' '}
          <strong className="font-semibold text-fg">{maskEmail(email)}</strong>
        </p>
      </div>
      <form noValidate onSubmit={f.submit} className="flex flex-col gap-7">
        <div className="flex flex-col gap-3">
          <OtpInput value={f.code} onChange={f.setCode} error={!!f.error} size="web" />
          {f.error && <CodeError message={f.error} />}
        </div>
        <div className="flex items-center justify-between text-sm text-muted">
          <span>Didn’t get it?</span>
          {f.seconds > 0 ? (
            <span>
              Resend in <strong className="text-fg tabular-nums">{f.timer}</strong>
            </span>
          ) : (
            <button type="button" onClick={f.resend} className="font-semibold text-fg underline">
              Resend code
            </button>
          )}
        </div>
        <Button type="submit" size="lg" className="text-base" disabled={f.submitting}>
          Verify and continue
        </Button>
      </form>
    </WebAuthLayout>
  )
}
