import { Link } from 'react-router'

import { Button } from '@/components/ui/button'
import { Field, TextInput } from '@/components/ui/field'
import { Logo } from '@/components/ui/logo'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { paths } from '@/config/paths'
import { WebAuthLayout } from '@/features/auth/components/web-auth-layout'
import { useLoginForm } from '@/features/auth/use-auth-forms'
import { useIsDesktop } from '@/hooks/use-media-query'

export default function LoginPage() {
  return useIsDesktop() ? <WebLogin /> : <MobileLogin />
}

function RememberMe({
  checked,
  onChange,
  size,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  size: number
}) {
  return (
    <label className="flex min-h-11 items-center gap-2.5 text-sm text-fg-2">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="m-0 accent-[var(--text)]"
        style={{ width: size, height: size }}
      />
      Keep me logged in
    </label>
  )
}

function MobileLogin() {
  const f = useLoginForm()
  return (
    <div className="flex min-h-dvh flex-col bg-panel text-fg">
      <div className="relative flex h-[300px] flex-none flex-col justify-between px-6 pt-14">
        <svg
          className="absolute top-0 right-0 text-fg"
          width="390"
          height="300"
          viewBox="0 0 390 300"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="250"
            y="40"
            width="110"
            height="180"
            rx="18"
            fill="#2A2A33"
            transform="rotate(10 305 130)"
          />
          <rect
            x="200"
            y="70"
            width="110"
            height="180"
            rx="18"
            fill="#D4FF3A"
            transform="rotate(-6 255 160)"
          />
          <circle cx="255" cy="160" r="24" fill="currentColor" />
          <path d="M249 149v22l17-11-17-11z" fill="#D4FF3A" />
        </svg>
        <div className="relative flex items-center gap-2.5">
          <Logo wordmarkClassName="text-white" />
          <span className="ml-auto" />
          <ThemeToggle variant="glass" />
        </div>
        <h1 className="relative m-0 mb-7 max-w-[190px] font-display text-4xl leading-[1.05] font-bold tracking-[-1px] text-white">
          Welcome back
        </h1>
      </div>

      <form
        noValidate
        onSubmit={f.submit}
        className="flex flex-1 flex-col gap-[18px] rounded-t-[28px] bg-bg px-6 pt-8 pb-8"
      >
        <Field id="li-id" label="Email or username" error={f.errors.identifier}>
          <TextInput
            id="li-id"
            autoComplete="username"
            autoCapitalize="none"
            placeholder="you@example.com"
            className="h-[52px]"
            value={f.identifier}
            onChange={(e) => f.setIdentifier(e.target.value)}
            invalid={!!f.errors.identifier}
            describedBy="li-id-error"
          />
        </Field>
        <Field
          id="li-pass"
          label="Password"
          error={f.errors.password}
          aside={
            <a href="#" className="text-[13px] font-semibold text-fg underline hover:text-fg-2">
              Forgot?
            </a>
          }
        >
          <TextInput
            id="li-pass"
            type="password"
            autoComplete="current-password"
            className="h-[52px]"
            value={f.password}
            onChange={(e) => f.setPassword(e.target.value)}
            invalid={!!f.errors.password}
            describedBy="li-pass-error"
          />
        </Field>
        <RememberMe checked={f.remember} onChange={f.setRemember} size={20} />

        <div className="mt-auto flex flex-col gap-3.5">
          <Button type="submit" size="xl" disabled={f.submitting}>
            Log in
          </Button>
          <p className="m-0 text-center text-sm text-muted">
            New to Loop?{' '}
            <Link to={paths.signup} className="font-semibold text-fg underline hover:text-fg-2">
              Create an account
            </Link>
          </p>
        </div>
      </form>
    </div>
  )
}

function WebLogin() {
  const f = useLoginForm()
  return (
    <WebAuthLayout tab="login">
      <div className="flex flex-col gap-2">
        <h2 className="m-0 font-display text-[32px] font-bold tracking-[-1px]">Welcome back</h2>
        <p className="m-0 text-[15px] text-muted">Pick up where you left off.</p>
      </div>
      <form noValidate onSubmit={f.submit} className="flex flex-col gap-4">
        <Field id="w-id" label="Email or username" error={f.errors.identifier}>
          <TextInput
            id="w-id"
            autoComplete="username"
            autoCapitalize="none"
            placeholder="you@example.com"
            className="h-12 px-3.5 text-[15px]"
            value={f.identifier}
            onChange={(e) => f.setIdentifier(e.target.value)}
            invalid={!!f.errors.identifier}
            describedBy="w-id-error"
          />
        </Field>
        <Field
          id="w-lp"
          label="Password"
          error={f.errors.password}
          aside={
            <a href="#" className="text-[13px] font-semibold text-fg underline hover:text-fg-2">
              Forgot password?
            </a>
          }
        >
          <TextInput
            id="w-lp"
            type="password"
            autoComplete="current-password"
            className="h-12 px-3.5 text-[15px]"
            value={f.password}
            onChange={(e) => f.setPassword(e.target.value)}
            invalid={!!f.errors.password}
            describedBy="w-lp-error"
          />
        </Field>
        <RememberMe checked={f.remember} onChange={f.setRemember} size={18} />
        <Button type="submit" size="lg" className="text-base" disabled={f.submitting}>
          Log in
        </Button>
      </form>
    </WebAuthLayout>
  )
}
